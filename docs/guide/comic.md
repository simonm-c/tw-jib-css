---
title: Comic dots
---

<!-- llm-context: CMYK halftone dot backgrounds derived from any Tailwind color. Splits the color into overlapping cyan, magenta, yellow and black dot layers with CSS relative color syntax and radial gradients, composited with multiply for subtractive mixing. -->

# Comic dots

CMYK halftone dot backgrounds for any Tailwind color. Pure CSS, no images.

Comic mixes subtractively, the way ink lands on paper. Its sibling [Pixel](/guide/pixel) mixes additively, the way a display emits light. At its defaults the dots sit apart on white paper, so the color prints as a lighter tint of the one you passed in. Close the gap and it deepens; turn the dot up and the channels come apart.

::: info Browser support
Built on CSS relative color syntax, `min()`, `max()` and `clamp()`, `sqrt()`, `sign()`, `oklch()`, registered custom properties, and a `resolution` media query written in range syntax. Live status for each is at the foot of this page.
:::

::: warning Pairing with `text-contrast-*`
The dots sit on the paper color, white by default, and `text-contrast-*` solves against the flat ink color alone. The solve holds when the dots close up far enough that no paper shows through the text. Set `comic-gap-0` and leave some bleed on; `comic-dot-0.5 comic-gap-0` covers well enough. The texture also has to win the paint over the flat color the solve reads. See [Composition](/guide/composition#what-automatic-contrast-can-see).
:::

## Quick reference

<UtilityTable :rows="[
  { class: 'bg-comic-<color>', styles: 'Sets color and applies CMYK dot pattern with background-blend-mode: multiply' },
  { class: 'bg-comic-<color>/<opacity>', styles: 'Same with opacity modifier, 0-100' },
  { class: 'bg-comic-<color>/[<number>]', styles: 'Same with a 0-1 opacity' },
  { class: 'bg-comic-[<value>]', styles: 'Arbitrary color value' },
  { class: 'bg-comic-(--var)', styles: 'Color from a custom property' },
  { class: 'comic-dot-<number>', styles: '--jib-comic-dot: --spacing(<number>). Screen scale. Gap and bleed scale with it.' },
  { class: 'comic-dot-[<value>]', styles: '--jib-comic-dot: <value>' },
  { class: 'comic-bleed-<number>', styles: '--jib-comic-bleed: <number>. Ink spread past the dot edge, in dots.' },
  { class: 'comic-bleed-[<number>]', styles: '--jib-comic-bleed: <number>' },
  { class: 'comic-gap-<number>', styles: '--jib-comic-gap: <number>. Space between dots, in dots.' },
  { class: 'comic-gap-[<number>]', styles: '--jib-comic-gap: <number>' },
  { class: 'comic-paper-<color>', styles: 'Paper under the dots. Defaults to the --jib-comic-paper theme variable, white.' },
  { class: 'comic-paper-<color>/<opacity>', styles: 'Same with an alpha modifier' },
  { class: 'comic-paper-transparent', styles: 'Removes the paper, so the dots print straight onto whatever is behind the element' },
  { class: 'comic-paper-[<value>]', styles: 'Arbitrary paper color' },
  { class: 'comic-paper-(color:--var)', styles: 'Paper color from a custom property' },
  { class: 'bg-top, bg-center, bg-bottom-right, …', styles: 'Anchors the dot grid. Keywords only.' },
]" />

## How it works

Each color decomposes into CMYK channels from the inverse of its RGB values:

| Dot             | Color            | Coverage                        |
| --------------- | ---------------- | ------------------------------- |
| **C** (cyan)    | `rgb(0 255 255)` | `(max(R,G,B) - R) / max(R,G,B)` |
| **M** (magenta) | `rgb(255 0 255)` | `(max(R,G,B) - G) / max(R,G,B)` |
| **Y** (yellow)  | `rgb(255 255 0)` | `(max(R,G,B) - B) / max(R,G,B)` |
| **K** (black)   | `rgb(0 0 0)`     | `1 - max(R,G,B) / 255`          |

Coverage sets the size of each dot, the way a printing plate does. Every dot prints at full ink strength, and a 40% cyan dot has 40% of the area of a full one. A full dot has the radius of one drawn dot, which is `comic-dot` plus a fraction of a pixel, so at `comic-gap-0` and `comic-bleed-0` full dots just touch their neighbors of the same ink and paper shows between them. Bleed feathers each dot past its edge and into its neighbors, so a higher bleed trends toward a solid wash. A wider gap spaces the same dots further apart, so more paper shows.

The four dot layers sit close together, so at a normal viewing distance the eye blends them into one color. They composite through `background-blend-mode: multiply` for subtractive color mixing, just like a printing press.

::: warning `bg-blend-*` overwrites that list
`background-blend-mode` repeats a single value across every layer, and Tailwind's `bg-blend-*` sets one. It sorts after the halftone, so `bg-comic-* bg-blend-multiply` blends nothing with the halftone — it replaces the per-layer list the CMYK mixing is built from, including the `normal` entries that keep a ripple, a border gradient and the colour underlay out of the mix.
:::

## Basic usage

Add `bg-comic-<color>` to any element:

<Example>
  <div class="flex gap-4">
    <div class="bg-comic-red-500 size-24 rounded-lg"></div>
    <div class="bg-comic-blue-500 size-24 rounded-lg"></div>
    <div class="bg-comic-emerald-500 size-24 rounded-lg"></div>
    <div class="bg-comic-amber-500 size-24 rounded-lg"></div>
  </div>
</Example>

## Gap

Control the space between dots with `comic-gap-<number>`. The value counts in dots, so `comic-gap-4` leaves four dots of space. The default is 2.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-gap-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">gap-0</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-gap-1 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">gap-1</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-gap-2 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">gap-2</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-gap-4 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">gap-4</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-gap-8 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">gap-8</p>
    </div>
  </div>
</Example>

The grid cell works out to `drawn dot × (2 + gap)`. The drawn dot is slightly larger than `comic-dot`, and [Dot size](#dot-size) says by how much. Gap moves the dots apart without resizing them, so the color lightens as the gap grows.

## Dot size

Set the scale of the screen with `comic-dot-<number>`, using the Tailwind spacing scale. The default is 1px. Gap and bleed count in dots, so a larger dot zooms the whole pattern in and keeps its proportions.

The dot draws slightly larger than the value you set, at `comic-dot` plus 5/16 of a pixel. The extra fraction keeps the cell off a whole number of device pixels, where every dot of one ink would round to the same pixels.

The drawn dot also has a minimum, and the minimum depends on the screen. At 2× and above it is the drawn 1px dot, about 1.3px. Below 2× it rises to about 2.1px, because a dot smaller than that spans too few device pixels there to hold its hue. On a screen below 2×, the default 1px dot therefore draws at the minimum, and `comic-dot-0.5` and larger draw at their own size.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-0.5 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">dot-0.5</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">dot-1</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1.5 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">dot-1.5</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-2 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">dot-2</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-3 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">dot-3</p>
    </div>
  </div>
</Example>

## Bleed

Control how far ink spreads past each dot edge with `comic-bleed-<number>`, counted in dots. The default is 1.

- `comic-bleed-0` prints hard-edged dots at any dot size. Each dot snaps to the nearest of a few fixed sizes, so dots step in size between neighbouring shades, and a very faint ink can print no dot at all.
- Each dot keeps full ink to its edge and feathers outward from there. A small dot gets a faint halo and a large one a strong halo, so the mix of inks holds.
- Bleed adds ink. Higher values spread the dots into each other and darken the color toward solid ink.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">bleed-0</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-bleed-1 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">bleed-1</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-bleed-2 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">bleed-2</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-bleed-3 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">bleed-3</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-bleed-4 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">bleed-4</p>
    </div>
  </div>
</Example>

## Position

Tailwind's position keywords anchor the dot grid. With no position the grid starts at the top-left corner, so a growing `comic-dot` pushes every dot toward the bottom right. With `bg-center` a cyan dot sits on the centre and the grid grows outward from it. Hover a swatch to grow its dots:

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-dot-1 comic-bleed-0 transition-[--jib-comic-dot] duration-700 hover:comic-dot-4 size-24 rounded-lg"></div>
      <div class="text-center text-xs font-mono opacity-60">no position</div>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-dot-1 comic-bleed-0 bg-center transition-[--jib-comic-dot] duration-700 hover:comic-dot-4 size-24 rounded-lg"></div>
      <div class="text-center text-xs font-mono opacity-60">bg-center</div>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-blue-500 comic-dot-1 comic-bleed-0 bg-bottom-right transition-[--jib-comic-dot] duration-700 hover:comic-dot-4 size-24 rounded-lg"></div>
      <div class="text-center text-xs font-mono opacity-60">bg-bottom-right</div>
    </div>
  </div>
</Example>

::: info Keywords only
`bg-top`, `bg-bottom`, `bg-left`, `bg-right`, `bg-center` and the four `bg-top-left`-style corners reach the dots. The magenta, yellow and black screens sit a fraction of a cell from the anchor, and `calc()` can add that to a percentage but not to a keyword or to a two-value pair. An arbitrary `bg-position-[…]` therefore leaves the grid anchored top-left.
:::

## Opacity

Add an opacity modifier with the `/` syntax to fade the whole pattern, all four CMYK dot layers and the paper. The bare value is a percentage (0–100); a bracketed value is a 0–1 alpha, so `/50` and `/[0.5]` are the same. The bracketed-percentage form `/[50%]` that the color utilities accept is not available here, because converting it would need `calc(x / 100%)`, and dividing one percentage by another is not yet valid in every supported browser.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">100%</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500/75 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">/75</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500/50 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">/50</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500/25 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">/25</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500/10 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">/10</p>
    </div>
  </div>
</Example>

It scales every CMYK channel's opacity and the paper's by the same factor. To fade the paper and keep the dots at full strength, see [Transparent and faded paper](#transparent-and-faded-paper).

## Paper

The dots print on paper, white by default. `comic-paper-<color>` changes it for one element. It takes any color, including arbitrary values and `(color:--var)`, and an `/alpha` modifier, the same as `bg-*`. The ink multiplies into the paper, so colored paper tints every dot the way newsprint does.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1.5 comic-bleed-0 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">default</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1.5 comic-bleed-0 comic-paper-[#f4ead0] size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">[#f4ead0]</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1.5 comic-bleed-0 comic-paper-amber-200 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">amber-200</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1.5 comic-bleed-0 comic-paper-sky-200 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">sky-200</p>
    </div>
    <div class="space-y-1.5">
      <div class="bg-comic-red-500 comic-dot-1.5 comic-bleed-0 comic-paper-sky-200/40 size-24 rounded-lg"></div>
      <p class="m-0 text-center text-xs font-mono opacity-60">sky-200/40</p>
    </div>
  </div>
</Example>

`comic-paper-*` applies only to the element that carries it. A comic nested inside that element keeps the default paper.

### Transparent and faded paper

Three utilities let what is behind the element show through. None of them blend with it.

- `bg-comic-<color>/<opacity>` fades the dots and the paper together.
- `comic-paper-<color>/<alpha>` fades the paper only. The dots keep full strength.
- `comic-paper-transparent` removes the paper. The dots print straight onto whatever is behind.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="relative size-24 rounded-lg overflow-hidden bg-linear-to-br from-sky-400 to-indigo-600">
        <div class="absolute inset-0 bg-comic-black comic-dot-1.5 comic-bleed-0 comic-gap-4"></div>
      </div>
      <p class="m-0 text-center text-xs font-mono opacity-60">default</p>
    </div>
    <div class="space-y-1.5">
      <div class="relative size-24 rounded-lg overflow-hidden bg-linear-to-br from-sky-400 to-indigo-600">
        <div class="absolute inset-0 bg-comic-black/50 comic-dot-1.5 comic-bleed-0 comic-gap-4"></div>
      </div>
      <p class="m-0 text-center text-xs font-mono opacity-60">bg-comic-black/50</p>
    </div>
    <div class="space-y-1.5">
      <div class="relative size-24 rounded-lg overflow-hidden bg-linear-to-br from-sky-400 to-indigo-600">
        <div class="absolute inset-0 bg-comic-black comic-dot-1.5 comic-bleed-0 comic-gap-4 comic-paper-white/50"></div>
      </div>
      <p class="m-0 text-center text-xs font-mono opacity-60">comic-paper-white/50</p>
    </div>
    <div class="space-y-1.5">
      <div class="relative size-24 rounded-lg overflow-hidden bg-linear-to-br from-sky-400 to-indigo-600">
        <div class="absolute inset-0 bg-comic-black comic-dot-1.5 comic-bleed-0 comic-gap-4 comic-paper-transparent"></div>
      </div>
      <p class="m-0 text-center text-xs font-mono opacity-60">comic-paper-transparent</p>
    </div>
  </div>
</Example>

### Blending with what is behind

`mix-blend-mode` blends the whole element with whatever is behind it. The dots and the paper mix with each other first, and the result blends as one image. There is no way to blend the dots and leave the paper out. `bg-blend-*` won't do it either, because `background-blend-mode` only mixes an element's own background layers and never reaches behind the element.

With `mix-blend-multiply`, each kind of paper behaves differently.

- White or transparent paper drops out, because multiplying by white changes nothing. Only the dots darken what is behind, so for most overlap effects the default paper is all you need.
- Colored paper multiplies too, and tints everything behind the element.
- Translucent colored paper, such as `comic-paper-amber-200/50`, still multiplies, only more weakly. The browser never lays it over the backdrop the normal way.

Overlapping comics with `mix-blend-multiply` mix their dots across elements the same way the dots mix within one element:

<Example>
  <div class="relative isolate h-40 w-64 bg-white">
    <div class="absolute top-0 left-6 size-28 rounded-full bg-comic-cyan-500 comic-dot-0.5 comic-gap-0 comic-bleed-0 mix-blend-multiply"></div>
    <div class="absolute top-0 left-30 size-28 rounded-full bg-comic-fuchsia-500 comic-dot-0.5 comic-gap-0 comic-bleed-0 mix-blend-multiply"></div>
    <div class="absolute top-12 left-18 size-28 rounded-full bg-comic-yellow-400 comic-dot-0.5 comic-gap-0 comic-bleed-0 mix-blend-multiply"></div>
  </div>
</Example>

To lay a paper normally under dots that multiply, split it across two elements. Put the paper underneath as a plain `bg-*`, and the dots on top with `comic-paper-transparent mix-blend-multiply`.

<Example>
  <div class="flex gap-3">
    <div class="space-y-1.5">
      <div class="relative isolate size-24 rounded-lg overflow-hidden bg-linear-to-r from-neutral-900 to-white">
        <div class="absolute inset-0 bg-comic-red-500 comic-gap-4 comic-paper-amber-200/50 mix-blend-multiply"></div>
      </div>
      <p class="m-0 text-center text-xs font-mono opacity-60">one element</p>
    </div>
    <div class="space-y-1.5">
      <div class="relative isolate size-24 rounded-lg overflow-hidden bg-linear-to-r from-neutral-900 to-white">
        <div class="absolute inset-0 bg-amber-200/50"></div>
        <div class="absolute inset-0 bg-comic-red-500 comic-gap-4 comic-paper-transparent mix-blend-multiply"></div>
      </div>
      <p class="m-0 text-center text-xs font-mono opacity-60">two elements</p>
    </div>
  </div>
</Example>

```html
<div class="relative isolate">
  <div class="absolute inset-0 bg-amber-200/50"></div>
  <div class="absolute inset-0 bg-comic-red-500 comic-paper-transparent mix-blend-multiply"></div>
</div>
```

### Project default

The default paper is the `--jib-comic-paper` theme variable. Override it in your own `@theme` to change the paper for every `bg-comic-*` without `comic-paper-*`:

```css
@theme {
  --jib-comic-paper: #f4ead0;
}
```

## CMYK channel behavior

Every Tailwind color at every shade, rendered as Ben Day dots. Grays produce only K (black) dots with no color cast, which is what proper CMYK conversion buys you over naive CMY.

<div class="space-y-4 my-6">
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Slate</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-slate-50 h-10 rounded-sm" title="slate-50"></div>
      <div class="bg-comic-slate-100 h-10 rounded-sm" title="slate-100"></div>
      <div class="bg-comic-slate-200 h-10 rounded-sm" title="slate-200"></div>
      <div class="bg-comic-slate-300 h-10 rounded-sm" title="slate-300"></div>
      <div class="bg-comic-slate-400 h-10 rounded-sm" title="slate-400"></div>
      <div class="bg-comic-slate-500 h-10 rounded-sm" title="slate-500"></div>
      <div class="bg-comic-slate-600 h-10 rounded-sm" title="slate-600"></div>
      <div class="bg-comic-slate-700 h-10 rounded-sm" title="slate-700"></div>
      <div class="bg-comic-slate-800 h-10 rounded-sm" title="slate-800"></div>
      <div class="bg-comic-slate-900 h-10 rounded-sm" title="slate-900"></div>
      <div class="bg-comic-slate-950 h-10 rounded-sm" title="slate-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Gray</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-gray-50 h-10 rounded-sm" title="gray-50"></div>
      <div class="bg-comic-gray-100 h-10 rounded-sm" title="gray-100"></div>
      <div class="bg-comic-gray-200 h-10 rounded-sm" title="gray-200"></div>
      <div class="bg-comic-gray-300 h-10 rounded-sm" title="gray-300"></div>
      <div class="bg-comic-gray-400 h-10 rounded-sm" title="gray-400"></div>
      <div class="bg-comic-gray-500 h-10 rounded-sm" title="gray-500"></div>
      <div class="bg-comic-gray-600 h-10 rounded-sm" title="gray-600"></div>
      <div class="bg-comic-gray-700 h-10 rounded-sm" title="gray-700"></div>
      <div class="bg-comic-gray-800 h-10 rounded-sm" title="gray-800"></div>
      <div class="bg-comic-gray-900 h-10 rounded-sm" title="gray-900"></div>
      <div class="bg-comic-gray-950 h-10 rounded-sm" title="gray-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Zinc</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-zinc-50 h-10 rounded-sm" title="zinc-50"></div>
      <div class="bg-comic-zinc-100 h-10 rounded-sm" title="zinc-100"></div>
      <div class="bg-comic-zinc-200 h-10 rounded-sm" title="zinc-200"></div>
      <div class="bg-comic-zinc-300 h-10 rounded-sm" title="zinc-300"></div>
      <div class="bg-comic-zinc-400 h-10 rounded-sm" title="zinc-400"></div>
      <div class="bg-comic-zinc-500 h-10 rounded-sm" title="zinc-500"></div>
      <div class="bg-comic-zinc-600 h-10 rounded-sm" title="zinc-600"></div>
      <div class="bg-comic-zinc-700 h-10 rounded-sm" title="zinc-700"></div>
      <div class="bg-comic-zinc-800 h-10 rounded-sm" title="zinc-800"></div>
      <div class="bg-comic-zinc-900 h-10 rounded-sm" title="zinc-900"></div>
      <div class="bg-comic-zinc-950 h-10 rounded-sm" title="zinc-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Neutral</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-neutral-50 h-10 rounded-sm" title="neutral-50"></div>
      <div class="bg-comic-neutral-100 h-10 rounded-sm" title="neutral-100"></div>
      <div class="bg-comic-neutral-200 h-10 rounded-sm" title="neutral-200"></div>
      <div class="bg-comic-neutral-300 h-10 rounded-sm" title="neutral-300"></div>
      <div class="bg-comic-neutral-400 h-10 rounded-sm" title="neutral-400"></div>
      <div class="bg-comic-neutral-500 h-10 rounded-sm" title="neutral-500"></div>
      <div class="bg-comic-neutral-600 h-10 rounded-sm" title="neutral-600"></div>
      <div class="bg-comic-neutral-700 h-10 rounded-sm" title="neutral-700"></div>
      <div class="bg-comic-neutral-800 h-10 rounded-sm" title="neutral-800"></div>
      <div class="bg-comic-neutral-900 h-10 rounded-sm" title="neutral-900"></div>
      <div class="bg-comic-neutral-950 h-10 rounded-sm" title="neutral-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Stone</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-stone-50 h-10 rounded-sm" title="stone-50"></div>
      <div class="bg-comic-stone-100 h-10 rounded-sm" title="stone-100"></div>
      <div class="bg-comic-stone-200 h-10 rounded-sm" title="stone-200"></div>
      <div class="bg-comic-stone-300 h-10 rounded-sm" title="stone-300"></div>
      <div class="bg-comic-stone-400 h-10 rounded-sm" title="stone-400"></div>
      <div class="bg-comic-stone-500 h-10 rounded-sm" title="stone-500"></div>
      <div class="bg-comic-stone-600 h-10 rounded-sm" title="stone-600"></div>
      <div class="bg-comic-stone-700 h-10 rounded-sm" title="stone-700"></div>
      <div class="bg-comic-stone-800 h-10 rounded-sm" title="stone-800"></div>
      <div class="bg-comic-stone-900 h-10 rounded-sm" title="stone-900"></div>
      <div class="bg-comic-stone-950 h-10 rounded-sm" title="stone-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Red</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-red-50 h-10 rounded-sm" title="red-50"></div>
      <div class="bg-comic-red-100 h-10 rounded-sm" title="red-100"></div>
      <div class="bg-comic-red-200 h-10 rounded-sm" title="red-200"></div>
      <div class="bg-comic-red-300 h-10 rounded-sm" title="red-300"></div>
      <div class="bg-comic-red-400 h-10 rounded-sm" title="red-400"></div>
      <div class="bg-comic-red-500 h-10 rounded-sm" title="red-500"></div>
      <div class="bg-comic-red-600 h-10 rounded-sm" title="red-600"></div>
      <div class="bg-comic-red-700 h-10 rounded-sm" title="red-700"></div>
      <div class="bg-comic-red-800 h-10 rounded-sm" title="red-800"></div>
      <div class="bg-comic-red-900 h-10 rounded-sm" title="red-900"></div>
      <div class="bg-comic-red-950 h-10 rounded-sm" title="red-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Orange</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-orange-50 h-10 rounded-sm" title="orange-50"></div>
      <div class="bg-comic-orange-100 h-10 rounded-sm" title="orange-100"></div>
      <div class="bg-comic-orange-200 h-10 rounded-sm" title="orange-200"></div>
      <div class="bg-comic-orange-300 h-10 rounded-sm" title="orange-300"></div>
      <div class="bg-comic-orange-400 h-10 rounded-sm" title="orange-400"></div>
      <div class="bg-comic-orange-500 h-10 rounded-sm" title="orange-500"></div>
      <div class="bg-comic-orange-600 h-10 rounded-sm" title="orange-600"></div>
      <div class="bg-comic-orange-700 h-10 rounded-sm" title="orange-700"></div>
      <div class="bg-comic-orange-800 h-10 rounded-sm" title="orange-800"></div>
      <div class="bg-comic-orange-900 h-10 rounded-sm" title="orange-900"></div>
      <div class="bg-comic-orange-950 h-10 rounded-sm" title="orange-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Amber</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-amber-50 h-10 rounded-sm" title="amber-50"></div>
      <div class="bg-comic-amber-100 h-10 rounded-sm" title="amber-100"></div>
      <div class="bg-comic-amber-200 h-10 rounded-sm" title="amber-200"></div>
      <div class="bg-comic-amber-300 h-10 rounded-sm" title="amber-300"></div>
      <div class="bg-comic-amber-400 h-10 rounded-sm" title="amber-400"></div>
      <div class="bg-comic-amber-500 h-10 rounded-sm" title="amber-500"></div>
      <div class="bg-comic-amber-600 h-10 rounded-sm" title="amber-600"></div>
      <div class="bg-comic-amber-700 h-10 rounded-sm" title="amber-700"></div>
      <div class="bg-comic-amber-800 h-10 rounded-sm" title="amber-800"></div>
      <div class="bg-comic-amber-900 h-10 rounded-sm" title="amber-900"></div>
      <div class="bg-comic-amber-950 h-10 rounded-sm" title="amber-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Yellow</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-yellow-50 h-10 rounded-sm" title="yellow-50"></div>
      <div class="bg-comic-yellow-100 h-10 rounded-sm" title="yellow-100"></div>
      <div class="bg-comic-yellow-200 h-10 rounded-sm" title="yellow-200"></div>
      <div class="bg-comic-yellow-300 h-10 rounded-sm" title="yellow-300"></div>
      <div class="bg-comic-yellow-400 h-10 rounded-sm" title="yellow-400"></div>
      <div class="bg-comic-yellow-500 h-10 rounded-sm" title="yellow-500"></div>
      <div class="bg-comic-yellow-600 h-10 rounded-sm" title="yellow-600"></div>
      <div class="bg-comic-yellow-700 h-10 rounded-sm" title="yellow-700"></div>
      <div class="bg-comic-yellow-800 h-10 rounded-sm" title="yellow-800"></div>
      <div class="bg-comic-yellow-900 h-10 rounded-sm" title="yellow-900"></div>
      <div class="bg-comic-yellow-950 h-10 rounded-sm" title="yellow-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Lime</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-lime-50 h-10 rounded-sm" title="lime-50"></div>
      <div class="bg-comic-lime-100 h-10 rounded-sm" title="lime-100"></div>
      <div class="bg-comic-lime-200 h-10 rounded-sm" title="lime-200"></div>
      <div class="bg-comic-lime-300 h-10 rounded-sm" title="lime-300"></div>
      <div class="bg-comic-lime-400 h-10 rounded-sm" title="lime-400"></div>
      <div class="bg-comic-lime-500 h-10 rounded-sm" title="lime-500"></div>
      <div class="bg-comic-lime-600 h-10 rounded-sm" title="lime-600"></div>
      <div class="bg-comic-lime-700 h-10 rounded-sm" title="lime-700"></div>
      <div class="bg-comic-lime-800 h-10 rounded-sm" title="lime-800"></div>
      <div class="bg-comic-lime-900 h-10 rounded-sm" title="lime-900"></div>
      <div class="bg-comic-lime-950 h-10 rounded-sm" title="lime-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Green</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-green-50 h-10 rounded-sm" title="green-50"></div>
      <div class="bg-comic-green-100 h-10 rounded-sm" title="green-100"></div>
      <div class="bg-comic-green-200 h-10 rounded-sm" title="green-200"></div>
      <div class="bg-comic-green-300 h-10 rounded-sm" title="green-300"></div>
      <div class="bg-comic-green-400 h-10 rounded-sm" title="green-400"></div>
      <div class="bg-comic-green-500 h-10 rounded-sm" title="green-500"></div>
      <div class="bg-comic-green-600 h-10 rounded-sm" title="green-600"></div>
      <div class="bg-comic-green-700 h-10 rounded-sm" title="green-700"></div>
      <div class="bg-comic-green-800 h-10 rounded-sm" title="green-800"></div>
      <div class="bg-comic-green-900 h-10 rounded-sm" title="green-900"></div>
      <div class="bg-comic-green-950 h-10 rounded-sm" title="green-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Emerald</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-emerald-50 h-10 rounded-sm" title="emerald-50"></div>
      <div class="bg-comic-emerald-100 h-10 rounded-sm" title="emerald-100"></div>
      <div class="bg-comic-emerald-200 h-10 rounded-sm" title="emerald-200"></div>
      <div class="bg-comic-emerald-300 h-10 rounded-sm" title="emerald-300"></div>
      <div class="bg-comic-emerald-400 h-10 rounded-sm" title="emerald-400"></div>
      <div class="bg-comic-emerald-500 h-10 rounded-sm" title="emerald-500"></div>
      <div class="bg-comic-emerald-600 h-10 rounded-sm" title="emerald-600"></div>
      <div class="bg-comic-emerald-700 h-10 rounded-sm" title="emerald-700"></div>
      <div class="bg-comic-emerald-800 h-10 rounded-sm" title="emerald-800"></div>
      <div class="bg-comic-emerald-900 h-10 rounded-sm" title="emerald-900"></div>
      <div class="bg-comic-emerald-950 h-10 rounded-sm" title="emerald-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Teal</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-teal-50 h-10 rounded-sm" title="teal-50"></div>
      <div class="bg-comic-teal-100 h-10 rounded-sm" title="teal-100"></div>
      <div class="bg-comic-teal-200 h-10 rounded-sm" title="teal-200"></div>
      <div class="bg-comic-teal-300 h-10 rounded-sm" title="teal-300"></div>
      <div class="bg-comic-teal-400 h-10 rounded-sm" title="teal-400"></div>
      <div class="bg-comic-teal-500 h-10 rounded-sm" title="teal-500"></div>
      <div class="bg-comic-teal-600 h-10 rounded-sm" title="teal-600"></div>
      <div class="bg-comic-teal-700 h-10 rounded-sm" title="teal-700"></div>
      <div class="bg-comic-teal-800 h-10 rounded-sm" title="teal-800"></div>
      <div class="bg-comic-teal-900 h-10 rounded-sm" title="teal-900"></div>
      <div class="bg-comic-teal-950 h-10 rounded-sm" title="teal-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Cyan</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-cyan-50 h-10 rounded-sm" title="cyan-50"></div>
      <div class="bg-comic-cyan-100 h-10 rounded-sm" title="cyan-100"></div>
      <div class="bg-comic-cyan-200 h-10 rounded-sm" title="cyan-200"></div>
      <div class="bg-comic-cyan-300 h-10 rounded-sm" title="cyan-300"></div>
      <div class="bg-comic-cyan-400 h-10 rounded-sm" title="cyan-400"></div>
      <div class="bg-comic-cyan-500 h-10 rounded-sm" title="cyan-500"></div>
      <div class="bg-comic-cyan-600 h-10 rounded-sm" title="cyan-600"></div>
      <div class="bg-comic-cyan-700 h-10 rounded-sm" title="cyan-700"></div>
      <div class="bg-comic-cyan-800 h-10 rounded-sm" title="cyan-800"></div>
      <div class="bg-comic-cyan-900 h-10 rounded-sm" title="cyan-900"></div>
      <div class="bg-comic-cyan-950 h-10 rounded-sm" title="cyan-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Sky</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-sky-50 h-10 rounded-sm" title="sky-50"></div>
      <div class="bg-comic-sky-100 h-10 rounded-sm" title="sky-100"></div>
      <div class="bg-comic-sky-200 h-10 rounded-sm" title="sky-200"></div>
      <div class="bg-comic-sky-300 h-10 rounded-sm" title="sky-300"></div>
      <div class="bg-comic-sky-400 h-10 rounded-sm" title="sky-400"></div>
      <div class="bg-comic-sky-500 h-10 rounded-sm" title="sky-500"></div>
      <div class="bg-comic-sky-600 h-10 rounded-sm" title="sky-600"></div>
      <div class="bg-comic-sky-700 h-10 rounded-sm" title="sky-700"></div>
      <div class="bg-comic-sky-800 h-10 rounded-sm" title="sky-800"></div>
      <div class="bg-comic-sky-900 h-10 rounded-sm" title="sky-900"></div>
      <div class="bg-comic-sky-950 h-10 rounded-sm" title="sky-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Blue</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-blue-50 h-10 rounded-sm" title="blue-50"></div>
      <div class="bg-comic-blue-100 h-10 rounded-sm" title="blue-100"></div>
      <div class="bg-comic-blue-200 h-10 rounded-sm" title="blue-200"></div>
      <div class="bg-comic-blue-300 h-10 rounded-sm" title="blue-300"></div>
      <div class="bg-comic-blue-400 h-10 rounded-sm" title="blue-400"></div>
      <div class="bg-comic-blue-500 h-10 rounded-sm" title="blue-500"></div>
      <div class="bg-comic-blue-600 h-10 rounded-sm" title="blue-600"></div>
      <div class="bg-comic-blue-700 h-10 rounded-sm" title="blue-700"></div>
      <div class="bg-comic-blue-800 h-10 rounded-sm" title="blue-800"></div>
      <div class="bg-comic-blue-900 h-10 rounded-sm" title="blue-900"></div>
      <div class="bg-comic-blue-950 h-10 rounded-sm" title="blue-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Indigo</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-indigo-50 h-10 rounded-sm" title="indigo-50"></div>
      <div class="bg-comic-indigo-100 h-10 rounded-sm" title="indigo-100"></div>
      <div class="bg-comic-indigo-200 h-10 rounded-sm" title="indigo-200"></div>
      <div class="bg-comic-indigo-300 h-10 rounded-sm" title="indigo-300"></div>
      <div class="bg-comic-indigo-400 h-10 rounded-sm" title="indigo-400"></div>
      <div class="bg-comic-indigo-500 h-10 rounded-sm" title="indigo-500"></div>
      <div class="bg-comic-indigo-600 h-10 rounded-sm" title="indigo-600"></div>
      <div class="bg-comic-indigo-700 h-10 rounded-sm" title="indigo-700"></div>
      <div class="bg-comic-indigo-800 h-10 rounded-sm" title="indigo-800"></div>
      <div class="bg-comic-indigo-900 h-10 rounded-sm" title="indigo-900"></div>
      <div class="bg-comic-indigo-950 h-10 rounded-sm" title="indigo-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Violet</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-violet-50 h-10 rounded-sm" title="violet-50"></div>
      <div class="bg-comic-violet-100 h-10 rounded-sm" title="violet-100"></div>
      <div class="bg-comic-violet-200 h-10 rounded-sm" title="violet-200"></div>
      <div class="bg-comic-violet-300 h-10 rounded-sm" title="violet-300"></div>
      <div class="bg-comic-violet-400 h-10 rounded-sm" title="violet-400"></div>
      <div class="bg-comic-violet-500 h-10 rounded-sm" title="violet-500"></div>
      <div class="bg-comic-violet-600 h-10 rounded-sm" title="violet-600"></div>
      <div class="bg-comic-violet-700 h-10 rounded-sm" title="violet-700"></div>
      <div class="bg-comic-violet-800 h-10 rounded-sm" title="violet-800"></div>
      <div class="bg-comic-violet-900 h-10 rounded-sm" title="violet-900"></div>
      <div class="bg-comic-violet-950 h-10 rounded-sm" title="violet-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Purple</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-purple-50 h-10 rounded-sm" title="purple-50"></div>
      <div class="bg-comic-purple-100 h-10 rounded-sm" title="purple-100"></div>
      <div class="bg-comic-purple-200 h-10 rounded-sm" title="purple-200"></div>
      <div class="bg-comic-purple-300 h-10 rounded-sm" title="purple-300"></div>
      <div class="bg-comic-purple-400 h-10 rounded-sm" title="purple-400"></div>
      <div class="bg-comic-purple-500 h-10 rounded-sm" title="purple-500"></div>
      <div class="bg-comic-purple-600 h-10 rounded-sm" title="purple-600"></div>
      <div class="bg-comic-purple-700 h-10 rounded-sm" title="purple-700"></div>
      <div class="bg-comic-purple-800 h-10 rounded-sm" title="purple-800"></div>
      <div class="bg-comic-purple-900 h-10 rounded-sm" title="purple-900"></div>
      <div class="bg-comic-purple-950 h-10 rounded-sm" title="purple-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Fuchsia</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-fuchsia-50 h-10 rounded-sm" title="fuchsia-50"></div>
      <div class="bg-comic-fuchsia-100 h-10 rounded-sm" title="fuchsia-100"></div>
      <div class="bg-comic-fuchsia-200 h-10 rounded-sm" title="fuchsia-200"></div>
      <div class="bg-comic-fuchsia-300 h-10 rounded-sm" title="fuchsia-300"></div>
      <div class="bg-comic-fuchsia-400 h-10 rounded-sm" title="fuchsia-400"></div>
      <div class="bg-comic-fuchsia-500 h-10 rounded-sm" title="fuchsia-500"></div>
      <div class="bg-comic-fuchsia-600 h-10 rounded-sm" title="fuchsia-600"></div>
      <div class="bg-comic-fuchsia-700 h-10 rounded-sm" title="fuchsia-700"></div>
      <div class="bg-comic-fuchsia-800 h-10 rounded-sm" title="fuchsia-800"></div>
      <div class="bg-comic-fuchsia-900 h-10 rounded-sm" title="fuchsia-900"></div>
      <div class="bg-comic-fuchsia-950 h-10 rounded-sm" title="fuchsia-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Pink</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-pink-50 h-10 rounded-sm" title="pink-50"></div>
      <div class="bg-comic-pink-100 h-10 rounded-sm" title="pink-100"></div>
      <div class="bg-comic-pink-200 h-10 rounded-sm" title="pink-200"></div>
      <div class="bg-comic-pink-300 h-10 rounded-sm" title="pink-300"></div>
      <div class="bg-comic-pink-400 h-10 rounded-sm" title="pink-400"></div>
      <div class="bg-comic-pink-500 h-10 rounded-sm" title="pink-500"></div>
      <div class="bg-comic-pink-600 h-10 rounded-sm" title="pink-600"></div>
      <div class="bg-comic-pink-700 h-10 rounded-sm" title="pink-700"></div>
      <div class="bg-comic-pink-800 h-10 rounded-sm" title="pink-800"></div>
      <div class="bg-comic-pink-900 h-10 rounded-sm" title="pink-900"></div>
      <div class="bg-comic-pink-950 h-10 rounded-sm" title="pink-950"></div>
    </div>
  </div>
  <div>
    <p class="text-xs font-mono font-semibold mb-1">Rose</p>
    <div class="grid grid-cols-11 gap-0.5">
      <div class="bg-comic-rose-50 h-10 rounded-sm" title="rose-50"></div>
      <div class="bg-comic-rose-100 h-10 rounded-sm" title="rose-100"></div>
      <div class="bg-comic-rose-200 h-10 rounded-sm" title="rose-200"></div>
      <div class="bg-comic-rose-300 h-10 rounded-sm" title="rose-300"></div>
      <div class="bg-comic-rose-400 h-10 rounded-sm" title="rose-400"></div>
      <div class="bg-comic-rose-500 h-10 rounded-sm" title="rose-500"></div>
      <div class="bg-comic-rose-600 h-10 rounded-sm" title="rose-600"></div>
      <div class="bg-comic-rose-700 h-10 rounded-sm" title="rose-700"></div>
      <div class="bg-comic-rose-800 h-10 rounded-sm" title="rose-800"></div>
      <div class="bg-comic-rose-900 h-10 rounded-sm" title="rose-900"></div>
      <div class="bg-comic-rose-950 h-10 rounded-sm" title="rose-950"></div>
    </div>
  </div>
</div>

## Using a custom value

Use the arbitrary value syntax for colors not in the Tailwind palette:

<Example>
  <div class="flex gap-3">
    <div class="bg-comic-[#ff6600] size-24 rounded-lg"></div>
    <div class="bg-comic-[rgb(128,0,255)] size-24 rounded-lg"></div>
    <div class="bg-comic-[oklch(0.7_0.15_200)] size-24 rounded-lg"></div>
  </div>
</Example>

## Applying conditionally

All `bg-comic-*` and `comic-*` utilities support Tailwind's variant syntax:

```html
<!-- dots on hover -->
<div class="bg-blue-500 hover:bg-comic-blue-500"></div>

<!-- larger gaps from md up -->
<div class="bg-comic-red-500 md:comic-gap-8"></div>
```

## In practice

Swatches show the pattern; a panel shows what it is for. Every color below comes from `bg-comic-*`, and the red is the point: on press it is yellow and magenta dots, and the dots do the mixing. The keyline, the caption box and the display type are plain Tailwind.

<Example stretch label="comic · press sheet">
  <div class="bg-comic-[#f4ead0] p-3 font-bold text-neutral-900">
    <div class="bg-comic-[#c62828] relative aspect-[21/9] overflow-hidden border-4 border-neutral-900">
      <div class="absolute top-4 left-4 font-bowlby text-[26px] leading-[0.95] uppercase text-white drop-shadow-[3px_3px_0] drop-shadow-neutral-900">Four inks.<br/>One press.<br/>No images.</div>
      <div class="bg-comic-[#f6df6b] absolute top-3 right-3 max-w-[22ch] border-2 border-neutral-900 px-2 py-1 font-comic text-[11px] leading-[1.3] uppercase">This red is yellow and magenta dots. Nothing here is a photograph.</div>
      <div class="absolute right-4 bottom-3 bg-comic-[#f6df6b] bg-clip-text font-bowlby text-[52px] leading-[0.85] tracking-tight uppercase text-transparent drop-shadow-[4px_4px_0] drop-shadow-neutral-900">Krakk!</div>
      <div class="bg-comic-[#f6df6b] absolute bottom-3 left-4 border-2 border-neutral-900 px-1.5 py-0.5 font-comic text-[10px] leading-none uppercase">Fig. 01 · bg-comic-[#c62828]</div>
    </div>
    <div class="mt-3 grid grid-cols-5 gap-2">
      <div class="bg-comic-neutral-100 aspect-[3/2] border-2 border-neutral-900" title="comic-neutral-100"></div>
      <div class="bg-comic-neutral-300 aspect-[3/2] border-2 border-neutral-900" title="comic-neutral-300"></div>
      <div class="bg-comic-neutral-500 aspect-[3/2] border-2 border-neutral-900" title="comic-neutral-500"></div>
      <div class="bg-comic-neutral-700 aspect-[3/2] border-2 border-neutral-900" title="comic-neutral-700"></div>
      <div class="bg-comic-neutral-900 aspect-[3/2] border-2 border-neutral-900" title="comic-neutral-900"></div>
    </div>
    <div class="mt-2 font-comic text-[11px] leading-[1.3] uppercase">Fig. 02 · the issue goes to press in black and white. Same ink, no hue — dot coverage carries the tone.</div>
  </div>
</Example>

## Import

Included in `@import 'tw-jib-css'`. To import individually:

```css
@import 'tw-jib-css/comic';
```

<BaselineSupport :features="['relative-color', 'min-max-clamp', 'exp-functions', 'abs-sign', 'oklab', 'registered-custom-properties', 'resolution', 'media-query-range-syntax']" />
