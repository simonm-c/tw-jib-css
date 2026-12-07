import { expect, type Page } from '@playwright/test';

/**
 * Extractors fail on an absent `[data-test]` id rather than defaulting: a zero
 * reading is indistinguishable from a genuinely dark, transparent result, so a
 * renamed fixture would satisfy the assertion it was meant to prove.
 */

export interface ElementStyles {
  backgroundColor: string;
  backgroundImage: string;
  borderColor: string;
  /** Physical order: top, right, bottom, left. */
  borderStyles: [string, string, string, string];
  animation: string;
  animationDirection: string;
  blendMode: string;
  layerCount: number;
  backgroundClip: string;
  backgroundOrigin: string;
  backgroundSize: string;
  backgroundPosition: string;
  backgroundRepeat: string;
  backgroundAttachment: string;
  rgb: Rgb;
  /** Gamma-encoded brightness proxy, not WCAG relative luminance: the channels
   *  are not linearised. */
  luminance: number;
  alpha: number;
}

export interface Rgb {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface SampledColor extends Rgb {
  luminance: number;
}

function assertNonePlaceholder(missing: string[], page: string) {
  expect(
    missing,
    `missing [data-test] fixtures on ${page}: renamed or removed since the spec was written`,
  ).toEqual([]);
}

/** The canvas converts any computed colour format to RGBA, which makes the
 *  readback comparable across engines that serialise differently. */
export async function extractStyles(
  page: Page,
  selectors: string[],
): Promise<Record<string, ElementStyles>> {
  const { styles, missing } = await page.evaluate((sels) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext('2d')!;

    function colorToRgba(color: string) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      return { r, g, b, a: a / 255 };
    }

    const found: Record<string, ElementStyles> = {};
    const absent: string[] = [];
    for (const sel of sels) {
      const element = document.querySelector(`[data-test="${sel}"]`);
      if (!element) {
        absent.push(sel);
        continue;
      }
      const computed = getComputedStyle(element);
      const backgroundImage = computed.backgroundImage;
      const { r, g, b, a } = colorToRgba(computed.backgroundColor);
      found[sel] = {
        backgroundColor: computed.backgroundColor,
        backgroundImage,
        borderColor: computed.borderColor,
        borderStyles: [
          computed.borderTopStyle,
          computed.borderRightStyle,
          computed.borderBottomStyle,
          computed.borderLeftStyle,
        ],
        animation: computed.animation,
        animationDirection: computed.animationDirection,
        blendMode: computed.backgroundBlendMode,
        layerCount: backgroundImage === 'none' ? 0 : backgroundImage.split('gradient(').length - 1,
        backgroundClip: computed.backgroundClip,
        backgroundOrigin: computed.backgroundOrigin,
        backgroundSize: computed.backgroundSize,
        backgroundPosition: computed.backgroundPosition,
        backgroundRepeat: computed.backgroundRepeat,
        backgroundAttachment: computed.backgroundAttachment,
        rgb: { r, g, b, a },
        luminance: 0.2126 * (r / 255) + 0.7152 * (g / 255) + 0.0722 * (b / 255),
        alpha: a,
      };
    }
    return { styles: found, missing: absent };
  }, selectors);

  assertNonePlaceholder(missing, page.url());
  return styles;
}

/**
 * Samples the painted pixel. Computed style cannot answer this: a texture
 * module paints through gradient layers, so its background-color is transparent
 * whatever it looks like.
 */
export async function extractRenderedColors(
  page: Page,
  selectors: string[],
): Promise<Record<string, SampledColor>> {
  const screenshot = await page.screenshot({ fullPage: true });

  const { rects, missing } = await page.evaluate((sels) => {
    const found: Record<string, { x: number; y: number; w: number; h: number }> = {};
    const absent: string[] = [];
    for (const sel of sels) {
      const element = document.querySelector(`[data-test="${sel}"]`);
      if (!element) {
        absent.push(sel);
        continue;
      }
      const box = element.getBoundingClientRect();
      found[sel] = {
        x: box.x + window.scrollX,
        y: box.y + window.scrollY,
        w: box.width,
        h: box.height,
      };
    }
    return { rects: found, missing: absent };
  }, selectors);

  assertNonePlaceholder(missing, page.url());

  const sampled = await page.evaluate(
    async (args: {
      img: string;
      rects: Record<string, { x: number; y: number; w: number; h: number }>;
    }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${args.img}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(image, 0, 0);

      // The screenshot is in device pixels; getBoundingClientRect is in CSS px.
      const dpr = window.devicePixelRatio || 1;
      const result: Record<string, { r: number; g: number; b: number; a: number }> = {};
      for (const [sel, rect] of Object.entries(args.rects)) {
        const cx = Math.floor((rect.x + rect.w / 2) * dpr);
        const cy = Math.floor((rect.y + rect.h / 2) * dpr);
        const [r, g, b, a] = ctx.getImageData(cx, cy, 1, 1).data;
        result[sel] = { r, g, b, a: a / 255 };
      }
      return result;
    },
    { img: screenshot.toString('base64'), rects },
  );

  const out: Record<string, SampledColor> = {};
  for (const [sel, color] of Object.entries(sampled)) {
    out[sel] = {
      ...color,
      luminance: 0.2126 * (color.r / 255) + 0.7152 * (color.g / 255) + 0.0722 * (color.b / 255),
    };
  }
  return out;
}

/** One pixel of a halftone lands on a dot or on bare paper depending on where
 *  the lattice falls, so it cannot rank two textures by tone. */
export async function extractMeanColors(
  page: Page,
  selectors: string[],
): Promise<Record<string, SampledColor>> {
  const screenshot = await page.screenshot({ fullPage: true });

  const { rects, missing } = await page.evaluate((sels) => {
    const found: Record<string, { x: number; y: number; w: number; h: number }> = {};
    const absent: string[] = [];
    for (const sel of sels) {
      const element = document.querySelector(`[data-test="${sel}"]`);
      if (!element) {
        absent.push(sel);
        continue;
      }
      const box = element.getBoundingClientRect();
      found[sel] = {
        x: box.x + window.scrollX,
        y: box.y + window.scrollY,
        w: box.width,
        h: box.height,
      };
    }
    return { rects: found, missing: absent };
  }, selectors);

  assertNonePlaceholder(missing, page.url());

  const averaged = await page.evaluate(
    async (args: {
      img: string;
      rects: Record<string, { x: number; y: number; w: number; h: number }>;
    }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${args.img}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(image, 0, 0);

      const toLinear = (v: number) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      };
      const toEncoded = (c: number) =>
        Math.round(255 * (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055));

      const dpr = window.devicePixelRatio || 1;
      const result: Record<string, { r: number; g: number; b: number; a: number }> = {};
      for (const [sel, rect] of Object.entries(args.rects)) {
        const x = Math.ceil(rect.x * dpr);
        const y = Math.ceil(rect.y * dpr);
        const w = Math.floor((rect.x + rect.w) * dpr) - x;
        const h = Math.floor((rect.y + rect.h) * dpr) - y;
        const data = ctx.getImageData(x, y, w, h).data;
        const sum = [0, 0, 0, 0];
        for (let i = 0; i < data.length; i += 4) {
          sum[0] += toLinear(data[i]);
          sum[1] += toLinear(data[i + 1]);
          sum[2] += toLinear(data[i + 2]);
          sum[3] += data[i + 3] / 255;
        }
        const count = data.length / 4;
        result[sel] = {
          r: toEncoded(sum[0] / count),
          g: toEncoded(sum[1] / count),
          b: toEncoded(sum[2] / count),
          a: sum[3] / count,
        };
      }
      return result;
    },
    { img: screenshot.toString('base64'), rects },
  );

  const out: Record<string, SampledColor> = {};
  for (const [sel, color] of Object.entries(averaged)) {
    out[sel] = {
      ...color,
      luminance: 0.2126 * (color.r / 255) + 0.7152 * (color.g / 255) + 0.0722 * (color.b / 255),
    };
  }
  return out;
}

/** Anchor on any id the page defines: reading styles before it exists returns
 *  initial values that look real. */
export async function gotoExample(page: Page, path: string, anchorId: string) {
  await page.goto(path, { waitUntil: 'networkidle' });
  await page.locator(`[data-test="${anchorId}"]`).waitFor();
}

export function splitLayers(backgroundImage: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of backgroundImage) {
    if (char === '(') depth++;
    if (char === ')') depth--;
    if (char === ',' && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

/**
 * `toContain('gradient')` over the whole background-image passes on ANY layer,
 * so an element whose border gradient dropped out still passes. It is the last
 * layer, so check that layer alone. Pass a type where the test names one.
 */
export function expectBorderGradient(
  styles: Record<string, ElementStyles>,
  ids: string[],
  type: 'linear' | 'radial' | 'conic' | 'any' = 'any',
) {
  for (const id of ids) {
    const layers = splitLayers(styles[id].backgroundImage);
    const borderLayer = layers.at(-1) ?? '';
    const wanted = type === 'any' ? 'gradient(' : `${type}-gradient(`;
    expect(
      borderLayer,
      `${id}: border layer should be a ${type} gradient, got "${borderLayer.slice(0, 60)}"`,
    ).toContain(wanted);
  }
}

/** 0 = identical, 441 = opposite. */
export function colorDistance(a: Rgb, b: Rgb): number {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
}

/** Gate on capability, never a browser name: each spec records what the engine
 *  does, and one that ships the feature needs no edit. */
export async function supportsQuery(page: Page, query: string): Promise<boolean> {
  return page.evaluate((q) => CSS.supports(q), query);
}

export function borderStopPositions(styles: ElementStyles): string[] {
  const layer = splitLayers(styles.backgroundImage).at(-1) ?? '';
  const args = layer.slice(layer.indexOf('(') + 1, layer.lastIndexOf(')'));
  return splitLayers(args)
    .map((stop) => /(-?[\d.]+%)$/.exec(stop.trim())?.[1])
    .filter((position): position is string => position !== undefined);
}

export interface InkShares {
  cyan: number;
  magenta: number;
  yellow: number;
}

/** The comic separation with K left out, which holds for a colour whose brightest channel is full. */
export function inkSharesOf(color: Rgb): InkShares {
  const brightest = Math.max(color.r, color.g, color.b);
  return {
    cyan: (brightest - color.r) / brightest,
    magenta: (brightest - color.g) / brightest,
    yellow: (brightest - color.b) / brightest,
  };
}

/** Degrees, 0 to 360. */
export function hueOf(color: Rgb): number {
  const strongest = Math.max(color.r, color.g, color.b);
  const spread = strongest - Math.min(color.r, color.g, color.b);
  const sextant =
    strongest === color.r
      ? (color.g - color.b) / spread
      : strongest === color.g
        ? (color.b - color.r) / spread + 2
        : (color.r - color.g) / spread + 4;
  return (sextant * 60 + 360) % 360;
}

export function hueDistance(first: number, second: number): number {
  const apart = Math.abs(first - second) % 360;
  return Math.min(apart, 360 - apart);
}

export interface Paint {
  /** The average of the encoded sRGB values, which is what a CSS blur of the dots resolves to. */
  mean: Rgb;
  /** The share of device pixels each ink darkens past half. */
  inked: InkShares;
}

/** One screenshot per element: far down a long page, a full-page capture at 2× reads back blank
 *  in Chromium. */
export async function extractPaint(
  page: Page,
  selectors: string[],
): Promise<Record<string, Paint>> {
  const missing: string[] = [];
  const shots: Record<string, string> = {};
  for (const selector of selectors) {
    const element = page.locator(`[data-test="${selector}"]`);
    if ((await element.count()) === 0) {
      missing.push(selector);
      continue;
    }
    shots[selector] = (await element.screenshot()).toString('base64');
  }

  assertNonePlaceholder(missing, page.url());

  return page.evaluate(async (images: Record<string, string>) => {
    const half = 255 / 2;

    const result: Record<
      string,
      {
        mean: { r: number; g: number; b: number; a: number };
        inked: { cyan: number; magenta: number; yellow: number };
      }
    > = {};
    for (const [selector, encoded] of Object.entries(images)) {
      const image = new Image();
      image.src = `data:image/png;base64,${encoded}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext('2d')!;
      context.drawImage(image, 0, 0);
      // Inset by a pixel: an element's box need not land on device pixels.
      const data = context.getImageData(1, 1, image.width - 2, image.height - 2).data;
      const sum = [0, 0, 0];
      const inked = { cyan: 0, magenta: 0, yellow: 0 };
      for (let i = 0; i < data.length; i += 4) {
        sum[0] += data[i];
        sum[1] += data[i + 1];
        sum[2] += data[i + 2];
        if (data[i] < half) inked.cyan++;
        if (data[i + 1] < half) inked.magenta++;
        if (data[i + 2] < half) inked.yellow++;
      }
      const count = data.length / 4;
      result[selector] = {
        mean: {
          r: sum[0] / count,
          g: sum[1] / count,
          b: sum[2] / count,
          a: 1,
        },
        inked: {
          cyan: inked.cyan / count,
          magenta: inked.magenta / count,
          yellow: inked.yellow / count,
        },
      };
    }
    return result;
  }, shots);
}
