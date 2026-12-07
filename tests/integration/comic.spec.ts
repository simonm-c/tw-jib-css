import { test, expect, type Page } from '@playwright/test';
import {
  colorDistance,
  extractMeanColors,
  extractPaint,
  extractRenderedColors,
  extractStyles,
  gotoExample,
  expectBorderGradient,
  hueDistance,
  hueOf,
  inkSharesOf,
  splitLayers,
  type InkShares,
  type Paint,
} from './helpers';

const PAGE = 'examples/comic';
const DOT_GAP_PAGE = 'examples/comic-dot-gap';

async function gotoPage(page: Page) {
  await gotoExample(page, PAGE, 'black');
}

/** Layer order: ripple, cyan, magenta, yellow, key, paper, border gradient. */
const CYAN = 1;
const MAGENTA = 2;

/** In CSS pixels. */
async function drawnDotOf(page: Page, id: string): Promise<number> {
  const dot = await page.locator(`[data-test="${id}"]`).evaluate((element, layer) => {
    const style = getComputedStyle(element);
    const cell = parseFloat(style.backgroundSize.split(',')[layer]);
    const gap = Number(style.getPropertyValue('--jib-comic-gap'));
    return cell / (2 + gap);
  }, CYAN);
  expect(dot, `${id} must size its cyan screen in pixels`).toBeGreaterThan(0);
  return dot;
}

async function comicDotOf(page: Page, id: string): Promise<number> {
  const dot = await page
    .locator(`[data-test="${id}"]`)
    .evaluate((element) =>
      parseFloat(getComputedStyle(element).getPropertyValue('--jib-comic-dot')),
    );
  expect(dot, `${id} must resolve comic-dot to pixels`).toBeGreaterThan(0);
  return dot;
}

/** A chosen line. At a 1px dot the 500 and 800 shades read inside it, and orange-500 printed
 *  with magenta as large as yellow reads outside it. */
const HUE_TOLERANCE_DEGREES = 20;

const INKS = ['cyan', 'magenta', 'yellow'] as const satisfies readonly (keyof InkShares)[];

/** A dot's radius is dot · √coverage, so radii compare as the roots of the shares. */
const radiusOf = (share: number) => Math.sqrt(share);

/** A trace ink may print nothing. Two bands is a chosen line for where an ink stops being
 *  a trace. */
const PRINTED_BANDS = 2;

async function bandsPerDot(page: Page, id: string): Promise<number> {
  const step = await page
    .locator(`[data-test="${id}"]`)
    .evaluate((element) => getComputedStyle(element).getPropertyValue('--jib-comic-step'));
  const bands = Number(/\/\s*(\d+)\s*\)\s*$/.exec(step)?.[1]);
  expect(bands, `${id} must expose its band count as the divisor of "${step}"`).toBeGreaterThan(0);
  return bands;
}

/** In CSS pixels. */
async function cellOf(page: Page, id: string): Promise<number> {
  const cell = await page
    .locator(`[data-test="${id}"]`)
    .evaluate(
      (element, layer) => parseFloat(getComputedStyle(element).backgroundSize.split(',')[layer]),
      CYAN,
    );
  expect(cell, `${id} must size its cyan screen in pixels`).toBeGreaterThan(0);
  return cell;
}

test.describe('bg-comic: primary colours render', () => {
  test('all primary colours produce gradient layers', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['black', 'white', 'red', 'green', 'blue', 'cyan', 'magenta', 'yellow'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });

  test('dark input (black) is darker than light input (yellow)', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    // Act
    const colors = await extractMeanColors(page, ['black', 'yellow']);
    // Assert
    expect(colors['black'].luminance).toBeLessThan(colors['yellow'].luminance);
  });
});

test.describe('comic-dot: dot size variations', () => {
  test('all dot size variants render with gradients', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['dot-0.5', 'dot-1', 'dot-1.5', 'dot-2', 'dot-3'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });
});

test.describe('comic-gap: gap variations', () => {
  test('all gap variants render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['gap-0', 'gap-1', 'gap-2', 'gap-4', 'gap-8', 'gap-16'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });
});

test.describe('comic-bleed: bleed variations', () => {
  test('all bleed variants render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['bleed-0', 'bleed-0.5', 'bleed-1', 'bleed-1.5', 'bleed-2'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });
});

test.describe('bg-comic opacity modifier', () => {
  test('all opacity variants render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = [
      'opacity-100',
      'opacity-75',
      'opacity-50',
      'opacity-25',
      'opacity-10',
      'opacity-0',
    ];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });

  test('reduced opacity produces lighter appearance', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    // Act
    const colors = await extractMeanColors(page, ['opacity-100', 'opacity-50']);
    // Assert
    expect(colors['opacity-50'].luminance).toBeGreaterThan(colors['opacity-100'].luminance);
  });
});

test.describe('comic-paper: the base layer paints the paper colour', () => {
  const PAPERS = [
    ['paper-amber', 'a coloured paper paints that colour'],
    ['paper-transparent', 'a transparent paper shows what is behind the element'],
    ['paper-alpha', 'the /alpha modifier fades the paper over what is behind it'],
    ['paper-nested', "a comic inside a comic-paper ancestor keeps the theme's white paper"],
  ] as const;

  for (const [id, behaviour] of PAPERS) {
    test(`${id}: ${behaviour}`, async ({ page }) => {
      // Arrange
      await gotoPage(page);
      const reference = `${id}-reference`;

      // Act
      const painted = await extractRenderedColors(page, [id, reference]);

      // Assert
      expect(
        colorDistance(painted[id], painted[reference]),
        `${id} painted ${JSON.stringify(painted[id])} where ${reference} painted ${JSON.stringify(painted[reference])}`,
      ).toBeLessThan(12);
    });
  }
});

test.describe('comic: bg-position anchors the dot screens', () => {
  const ANCHORS = [
    ['anchor-default', '0% 0%'],
    ['anchor-center', '50% 50%'],
    ['anchor-bottom-right', '100% 100%'],
    ['anchor-arbitrary', '0% 0%'],
  ] as const;

  for (const [id, position] of ANCHORS) {
    test(`${id} puts the cyan screen at ${position}`, async ({ page }) => {
      // Arrange
      await gotoPage(page);
      // Act
      const styles = await extractStyles(page, [id]);
      // Assert
      expect(styles[id].backgroundImage, `${id} should keep its layers`).not.toBe('none');
      expect(
        splitLayers(styles[id].backgroundPosition)[CYAN],
        `${id}: the cyan screen sits on the bg-position anchor`,
      ).toBe(position);
    });
  }

  test('bg-center offsets the magenta screen from the centre, not from the corner', async ({
    page,
  }) => {
    // Arrange
    await gotoPage(page);
    // Act
    const styles = await extractStyles(page, ['anchor-center']);
    const layers = splitLayers(styles['anchor-center'].backgroundPosition);
    // Assert
    expect(layers[MAGENTA], 'magenta is measured from the 50% anchor').toContain('50%');
    expect(layers[MAGENTA], "magenta keeps its knight's-move offset from cyan").not.toBe(
      layers[CYAN],
    );
  });
});

test.describe('comic: a full dot reaches its cell edge', () => {
  test('full dots at gap 0 and bleed 0 touch without overlapping', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const linear = (channel: number) => ((channel / 255 + 0.055) / 1.055) ** 2.4;
    // Act
    const colors = await extractMeanColors(page, ['full-touch']);
    // Assert
    expect(
      linear(colors['full-touch'].r),
      'a circle inscribed in its cell leaves 1 - π/4 of the surface as paper, read from the red cyan ink absorbs',
    ).toBeCloseTo(1 - Math.PI / 4, 1);
  });

  test('bleed inks the paper between full dots', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    // Act
    const colors = await extractMeanColors(page, ['full-touch', 'full-bleed']);
    // Assert
    expect(
      colors['full-bleed'].r,
      'the feather must cover paper the hard-edged dots leave bare',
    ).toBeLessThan(colors['full-touch'].r);
  });
});

test.describe('comic dot + gap combinations', () => {
  test('representative dot+gap combos render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['d05-g1', 'd05-g4', 'd1-g2', 'd1-g8', 'd2-g4', 'd2-g16', 'd3-g8', 'd3-g32'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });
});

test.describe('comic + border gradient composition', () => {
  test('linear border directions render with gradients', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['border-linear-r', 'border-linear-b', 'border-linear-br', 'border-linear-angle'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id], 'linear');
    }
  });

  test('radial and conic border variants render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = ['border-radial', 'border-conic-0', 'border-conic-90'];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });

  test('border-spin variants render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = [
      'border-spin-default',
      'border-spin-fast',
      'border-spin-slow',
      'border-spin-longer',
    ];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id], 'conic');
    }
  });

  test('border via and interpolation variants render', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const ids = [
      'border-via-linear',
      'border-via-conic',
      'border-via-radial',
      'border-interp-oklch',
      'border-interp-hsl',
      'border-interp-longer',
      'border-interp-shorter',
    ];
    // Act
    const styles = await extractStyles(page, ids);
    // Assert
    for (const id of ids) {
      expectBorderGradient(styles, [id]);
    }
  });
});

test.describe('comic: full Tailwind colour palette', () => {
  test('all compare-* colours render with gradients', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const colors = [
      'compare-slate',
      'compare-gray',
      'compare-zinc',
      'compare-neutral',
      'compare-stone',
      'compare-red',
      'compare-orange',
      'compare-amber',
      'compare-yellow',
      'compare-lime',
      'compare-green',
      'compare-emerald',
      'compare-teal',
      'compare-cyan',
      'compare-sky',
      'compare-blue',
      'compare-indigo',
      'compare-violet',
      'compare-purple',
      'compare-fuchsia',
      'compare-pink',
      'compare-rose',
    ];
    // Act
    const styles = await extractStyles(page, colors);
    // Assert
    for (const id of colors) {
      expectBorderGradient(styles, [id]);
    }
  });

  test('blue scale 50–950 shows luminance gradient', async ({ page }) => {
    // Arrange
    await gotoPage(page);
    const shades = ['blue-50', 'blue-200', 'blue-500', 'blue-800', 'blue-950'];
    // Act
    const colors = await extractMeanColors(page, shades);
    // Assert
    expect(colors['blue-50'].luminance).toBeGreaterThan(colors['blue-950'].luminance);
  });
});

for (const density of [1, 2] as const) {
  test.describe(`comic: a 1px dot on a ${density}× screen`, () => {
    test.use({ deviceScaleFactor: density });

    const HUES = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'] as const;

    /** A pixel is inked by its centre, so dots close in radius can cover the same centres. Half a
     *  device pixel is a chosen line, not a derived one. */
    const RESOLVABLE_DEVICE_PIXELS = 0.5;

    async function dotInDevicePixels(page: Page, id: string): Promise<number> {
      return (await drawnDotOf(page, id)) * density;
    }

    /** The 200 shades are left out: near white a few small dots carry the whole hue, and it
     *  drifts. */
    for (const shade of [500, 800] as const) {
      for (const hue of HUES) {
        test(`${hue}-${shade} keeps the hue of its flat colour`, async ({ page }) => {
          // Arrange
          const id = `hue-${hue}-${shade}`;
          await gotoExample(page, PAGE, id);

          // Act
          const paint = await extractPaint(page, [id, `${id}-reference`]);
          const printed = hueOf(paint[id].mean);
          const flat = hueOf(paint[`${id}-reference`].mean);

          // Assert
          expect(
            hueDistance(printed, flat),
            `${id} averages to hue ${printed.toFixed(0)}° where its flat colour is ${flat.toFixed(0)}°`,
          ).toBeLessThan(HUE_TOLERANCE_DEGREES);
        });
      }
    }

    for (const shade of [200, 500] as const) {
      for (const hue of HUES) {
        test(`${hue}-${shade} prints a larger ink as a larger dot`, async ({ page }) => {
          // Arrange
          const id = `hue-${hue}-${shade}`;
          await gotoExample(page, PAGE, id);
          const bands = await bandsPerDot(page, id);
          const dot = await dotInDevicePixels(page, id);

          // Act
          const paint = await extractPaint(page, [id, `${id}-reference`]);
          const wanted = inkSharesOf(paint[`${id}-reference`].mean);
          const painted = paint[id].inked;

          // Assert
          for (const larger of INKS) {
            if (radiusOf(wanted[larger]) < PRINTED_BANDS / bands) continue;
            for (const smaller of INKS) {
              const apart = radiusOf(wanted[larger]) - radiusOf(wanted[smaller]);
              if (apart < 1 / bands || apart * dot < RESOLVABLE_DEVICE_PIXELS) continue;
              expect(
                painted[larger],
                `${id} wants ${larger} at ${wanted[larger].toFixed(2)} and ${smaller} at ${wanted[smaller].toFixed(2)}, a band or more and half a device pixel or more apart, but paints ${painted[larger].toFixed(2)} and ${painted[smaller].toFixed(2)} of its pixels`,
              ).toBeGreaterThan(painted[smaller]);
            }
          }
        });

        test(`${hue}-${shade} prints every ink two bands wide or more`, async ({ page }) => {
          // Arrange
          const id = `hue-${hue}-${shade}`;
          await gotoExample(page, PAGE, id);
          const bands = await bandsPerDot(page, id);

          // Act
          const paint = await extractPaint(page, [id, `${id}-reference`]);
          const wanted = inkSharesOf(paint[`${id}-reference`].mean);
          const painted = paint[id].inked;

          // Assert
          for (const ink of INKS) {
            if (radiusOf(wanted[ink]) < PRINTED_BANDS / bands) continue;
            expect(
              painted[ink],
              `${id} wants ${ink} at ${wanted[ink].toFixed(2)}, a dot ${(radiusOf(wanted[ink]) * bands).toFixed(1)} bands wide, and paints none`,
            ).toBeGreaterThan(0);
          }
        });
      }
    }
  });
}

for (const density of [1, 2] as const) {
  test.describe(`comic: the minimum dot on a ${density}× screen`, () => {
    test.use({ deviceScaleFactor: density });

    const HALF_PIXEL = 'd05-g2';
    const ONE_PIXEL = 'd1-g2';
    const TWO_PIXELS = 'd2-g2';
    const THREE_PIXELS = 'd3-g2';

    test('dots above the minimum draw as far apart as their comic-dot values', async ({ page }) => {
      // Arrange
      await gotoExample(page, PAGE, THREE_PIXELS);

      // Act
      const drawnApart =
        (await drawnDotOf(page, THREE_PIXELS)) - (await drawnDotOf(page, TWO_PIXELS));
      const setApart =
        (await comicDotOf(page, THREE_PIXELS)) - (await comicDotOf(page, TWO_PIXELS));

      // Assert
      expect(
        drawnApart,
        `comic-dot values ${setApart}px apart draw ${drawnApart}px apart: the screen may raise a dot to the minimum but never multiply one already above it`,
      ).toBeCloseTo(setApart, 3);
    });

    test('a dot below the minimum draws as large as the 1px dot', async ({ page }) => {
      // Arrange
      await gotoExample(page, PAGE, HALF_PIXEL);

      // Act
      const half = await drawnDotOf(page, HALF_PIXEL);
      const one = await drawnDotOf(page, ONE_PIXEL);

      // Assert
      expect(
        half,
        `a 0.5px comic-dot draws at ${half}px and a 1px one at ${one}px: nothing may draw smaller than the 1px dot does`,
      ).toBeCloseTo(one, 3);
    });

    if (density < 2) {
      test('the 1px dot is raised above its own size but stays below the 2px dot', async ({
        page,
      }) => {
        // Arrange
        await gotoExample(page, PAGE, ONE_PIXEL);

        // Act
        const offset =
          (await drawnDotOf(page, THREE_PIXELS)) - (await comicDotOf(page, THREE_PIXELS));
        const own = (await comicDotOf(page, ONE_PIXEL)) + offset;
        const one = await drawnDotOf(page, ONE_PIXEL);
        const two = await drawnDotOf(page, TWO_PIXELS);

        // Assert
        expect(
          one,
          `the 1px dot draws at ${one}px, and at its own ${own}px it spans too few device pixels below 2× to hold its hue`,
        ).toBeGreaterThan(own);
        expect(
          one,
          `the 1px dot draws at ${one}px and the 2px dot at ${two}px: a minimum at or above the 2px dot flattens the small sizes into one`,
        ).toBeLessThan(two);
      });
    } else {
      test('the 1px dot draws at its own size', async ({ page }) => {
        // Arrange
        await gotoExample(page, PAGE, ONE_PIXEL);

        // Act
        const offset =
          (await drawnDotOf(page, THREE_PIXELS)) - (await comicDotOf(page, THREE_PIXELS));
        const own = (await comicDotOf(page, ONE_PIXEL)) + offset;
        const one = await drawnDotOf(page, ONE_PIXEL);

        // Assert
        expect(
          one,
          `the 1px dot draws at ${one}px where comic-dot plus the offset is ${own}px: at 2× and above the minimum is the 1px dot itself`,
        ).toBeCloseTo(own, 3);
      });
    }
  });
}

const CELL_DOTS = ['0', '0.25', '0.5', '1', '1.5', '2', '3', '4'] as const;
const CELL_GAPS = [0, 1, 2, 4, 6, 8, 14, 16] as const;
const BELOW_ONE_PIXEL = ['0', '0.25', '0.5'] as const;
const ABOVE_EVERY_MINIMUM = ['2', '3', '4'] as const;

for (const density of [1, 2] as const) {
  test.describe(`comic: dot and gap combinations on a ${density}× screen`, () => {
    test.use({ deviceScaleFactor: density });

    for (const dot of CELL_DOTS) {
      test(`a ${dot}px dot draws at one size at every gap`, async ({ page }) => {
        // Arrange
        await gotoExample(page, DOT_GAP_PAGE, `cell-d${dot}-g0`);

        // Act
        const touching = await drawnDotOf(page, `cell-d${dot}-g0`);

        // Assert
        for (const gap of CELL_GAPS) {
          const drawn = await drawnDotOf(page, `cell-d${dot}-g${gap}`);
          expect(
            drawn,
            `a ${dot}px comic-dot draws at ${touching}px with gap 0 and ${drawn}px with gap ${gap}: the gap adds paper and must not resize the dot`,
          ).toBeCloseTo(touching, 3);
        }
      });

      test(`a ${dot}px dot repeats further apart at each larger gap`, async ({ page }) => {
        // Arrange
        await gotoExample(page, DOT_GAP_PAGE, `cell-d${dot}-g0`);

        // Act
        const cells: number[] = [];
        for (const gap of CELL_GAPS) cells.push(await cellOf(page, `cell-d${dot}-g${gap}`));

        // Assert
        for (let index = 1; index < CELL_GAPS.length; index++) {
          expect(
            cells[index],
            `a ${dot}px comic-dot repeats every ${cells[index - 1]}px at gap ${CELL_GAPS[index - 1]} and every ${cells[index]}px at gap ${CELL_GAPS[index]}`,
          ).toBeGreaterThan(cells[index - 1]);
        }
      });
    }

    for (const gap of CELL_GAPS) {
      test(`at gap ${gap}, dots above the minimum draw as far apart as their comic-dot values`, async ({
        page,
      }) => {
        // Arrange
        await gotoExample(page, DOT_GAP_PAGE, `cell-d4-g${gap}`);

        // Act
        const drawn: number[] = [];
        const set: number[] = [];
        for (const dot of ABOVE_EVERY_MINIMUM) {
          drawn.push(await drawnDotOf(page, `cell-d${dot}-g${gap}`));
          set.push(await comicDotOf(page, `cell-d${dot}-g${gap}`));
        }

        // Assert
        for (let index = 1; index < ABOVE_EVERY_MINIMUM.length; index++) {
          expect(
            drawn[index] - drawn[index - 1],
            `comic-dot ${set[index - 1]}px and ${set[index]}px draw at ${drawn[index - 1]}px and ${drawn[index]}px: the screen may raise a dot to the minimum but never multiply one already above it`,
          ).toBeCloseTo(set[index] - set[index - 1], 3);
        }
      });

      test(`at gap ${gap}, a larger comic-dot never draws a smaller dot`, async ({ page }) => {
        // Arrange
        await gotoExample(page, DOT_GAP_PAGE, `cell-d4-g${gap}`);

        // Act
        const drawn: number[] = [];
        for (const dot of CELL_DOTS) drawn.push(await drawnDotOf(page, `cell-d${dot}-g${gap}`));

        // Assert
        for (let index = 1; index < CELL_DOTS.length; index++) {
          expect(
            drawn[index],
            `comic-dot ${CELL_DOTS[index - 1]}px draws at ${drawn[index - 1]}px and ${CELL_DOTS[index]}px at ${drawn[index]}px`,
          ).toBeGreaterThanOrEqual(drawn[index - 1]);
        }
      });

      for (const dot of BELOW_ONE_PIXEL) {
        test(`at gap ${gap}, a ${dot}px dot draws as large as the 1px dot`, async ({ page }) => {
          // Arrange
          await gotoExample(page, DOT_GAP_PAGE, `cell-d${dot}-g${gap}`);

          // Act
          const below = await drawnDotOf(page, `cell-d${dot}-g${gap}`);
          const one = await drawnDotOf(page, `cell-d1-g${gap}`);

          // Assert
          expect(
            below,
            `a ${dot}px comic-dot draws at ${below}px and a 1px one at ${one}px: nothing may draw smaller than the 1px dot does`,
          ).toBeCloseTo(one, 3);
        });
      }
    }
  });
}

const TONE_COLOURS = ['orange-500', 'green-500', 'blue-800'] as const;
const TONE_DOTS = ['1', '1.5', '2'] as const;
const TONE_GAPS = [0, 1, 2, 4, 6] as const;

for (const density of [1, 2] as const) {
  test.describe(`comic: hue and tone across dot and gap on a ${density}× screen`, () => {
    test.use({ deviceScaleFactor: density });

    /** Centred first: an element already in the viewport is captured where it stands, and
     *  under the fixed site header that is the header's pixels. */
    async function paintOf(page: Page, id: string): Promise<Paint> {
      await page
        .locator(`[data-test="${id}"]`)
        .evaluate((element) => element.scrollIntoView({ block: 'center' }));
      return (await extractPaint(page, [id]))[id];
    }

    /** Chosen lines, not derived ones. */
    const HUE_DRIFT_DEGREES = 15;
    const HUE_SPREAD_DEGREES = 35;

    /** Signed degrees from the flat hue, −180 to 180. */
    async function hueOffsetsOf(page: Page, ids: string[], reference: string): Promise<number[]> {
      const flat = hueOf((await paintOf(page, reference)).mean);
      const offsets: number[] = [];
      for (const id of ids) {
        const printed = hueOf((await paintOf(page, id)).mean);
        offsets.push(((printed - flat + 540) % 360) - 180);
      }
      return offsets;
    }

    const describeOffsets = (offsets: number[]) =>
      offsets.map((offset) => `${offset.toFixed(0)}°`).join(', ');

    /** Rec. 709 luma of the encoded mean. */
    const lightnessOf = (color: { r: number; g: number; b: number }) =>
      0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b;

    for (const colour of TONE_COLOURS) {
      for (const dot of TONE_DOTS) {
        test(`${colour} at a ${dot}px dot averages to the hue of its flat colour across gaps`, async ({
          page,
        }) => {
          // Arrange
          const ids = TONE_GAPS.map((gap) => `combo-${colour}-d${dot}-g${gap}`);
          await gotoExample(page, DOT_GAP_PAGE, ids[0]);

          // Act
          const offsets = await hueOffsetsOf(page, ids, `combo-${colour}-reference`);
          const drift = offsets.reduce((sum, offset) => sum + offset, 0) / offsets.length;

          // Assert
          expect(
            Math.abs(drift),
            `${colour} at a ${dot}px dot reads ${describeOffsets(offsets)} from its flat hue at gaps ${TONE_GAPS.join(', ')}, ${drift.toFixed(0)}° on average: the whole screen prints a shifted hue`,
          ).toBeLessThan(HUE_DRIFT_DEGREES);
        });

        test(`${colour} at a ${dot}px dot holds its hue from gap to gap`, async ({ page }) => {
          // Arrange
          const ids = TONE_GAPS.map((gap) => `combo-${colour}-d${dot}-g${gap}`);
          await gotoExample(page, DOT_GAP_PAGE, ids[0]);

          // Act
          const offsets = await hueOffsetsOf(page, ids, `combo-${colour}-reference`);
          const spread = Math.max(...offsets) - Math.min(...offsets);

          // Assert
          expect(
            spread,
            `${colour} at a ${dot}px dot reads ${describeOffsets(offsets)} from its flat hue at gaps ${TONE_GAPS.join(', ')}, ${spread.toFixed(0)}° apart: the hue changes with the gap`,
          ).toBeLessThan(HUE_SPREAD_DEGREES);
        });

        for (const gap of TONE_GAPS) {
          test(`${colour} at a ${dot}px dot and gap ${gap} prints every ink two bands wide or more`, async ({
            page,
          }) => {
            // Arrange
            const id = `combo-${colour}-d${dot}-g${gap}`;
            await gotoExample(page, DOT_GAP_PAGE, id);
            const bands = await bandsPerDot(page, id);

            // Act
            const wanted = inkSharesOf((await paintOf(page, `combo-${colour}-reference`)).mean);
            const painted = (await paintOf(page, id)).inked;

            // Assert
            for (const ink of INKS) {
              if (radiusOf(wanted[ink]) < PRINTED_BANDS / bands) continue;
              expect(
                painted[ink],
                `${id} wants ${ink} at ${wanted[ink].toFixed(2)}, a dot ${(radiusOf(wanted[ink]) * bands).toFixed(1)} bands wide, and paints none`,
              ).toBeGreaterThan(0);
            }
          });
        }

        test(`${colour} at a ${dot}px dot prints lighter at each larger gap`, async ({ page }) => {
          // Arrange
          const ids = TONE_GAPS.map((gap) => `combo-${colour}-d${dot}-g${gap}`);
          await gotoExample(page, DOT_GAP_PAGE, ids[0]);

          // Act
          const paint = await extractPaint(page, ids);
          const lightness = ids.map((id) => lightnessOf(paint[id].mean));

          // Assert
          for (let index = 1; index < ids.length; index++) {
            expect(
              lightness[index],
              `${ids[index - 1]} averages to a lightness of ${lightness[index - 1].toFixed(1)} and ${ids[index]} to ${lightness[index].toFixed(1)}: more paper between the same dots must read lighter`,
            ).toBeGreaterThan(lightness[index - 1]);
          }
        });
      }
    }
  });
}
