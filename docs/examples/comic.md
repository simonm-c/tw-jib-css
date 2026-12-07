---
title: Comic Dots Test Fixtures
layout: page
---

# Comic dots test fixtures

Visual test page for `bg-comic-*` utilities.

Cell size = `drawn dot × (2 + gap)`, where the drawn dot is `comic-dot` plus 5/16px. Gap and bleed are multiples of the dot, so `comic-dot` zooms the whole screen.

## Utility classes, primary & secondary colors

Defaults: dot 1px, gap 2 × dot, bleed 1 × dot.

<div class="grid grid-cols-4 gap-4 my-6">
  <div>
    <div data-test="black" class="bg-comic-black h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-black, K only</p>
  </div>
  <div>
    <div data-test="white" class="bg-comic-white h-32 rounded-lg border border-gray-200"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-white, none</p>
  </div>
  <div>
    <div data-test="red" class="bg-comic-red-500 h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-red-500, M+Y</p>
  </div>
  <div>
    <div data-test="green" class="bg-comic-green-500 h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-green-500, C+Y</p>
  </div>
  <div>
    <div data-test="blue" class="bg-comic-blue-500 h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-blue-500, C+M</p>
  </div>
  <div>
    <div data-test="cyan" class="bg-comic-cyan-500 h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-cyan-500, C only</p>
  </div>
  <div>
    <div data-test="magenta" class="bg-comic-fuchsia-500 h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-fuchsia-500, M heavy</p>
  </div>
  <div>
    <div data-test="yellow" class="bg-comic-yellow-500 h-32 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-yellow-500, Y heavy</p>
  </div>
</div>

## Gap sizes (comic-gap-\*)

All using `bg-comic-blue-500`. Gap is a multiple of the dot: comic-gap-1 = 1 × dot, comic-gap-4 = 4 × dot.

<div class="grid grid-cols-6 gap-3 my-6">
  <div>
    <div data-test="gap-0" class="bg-comic-blue-500 comic-gap-0 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-0 (0 × dot)</p>
  </div>
  <div>
    <div data-test="gap-1" class="bg-comic-blue-500 comic-gap-1 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-1 (1 × dot)</p>
  </div>
  <div>
    <div data-test="gap-2" class="bg-comic-blue-500 comic-gap-2 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-2 (2 × dot)</p>
  </div>
  <div>
    <div data-test="gap-4" class="bg-comic-blue-500 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-4 (4 × dot)</p>
  </div>
  <div>
    <div data-test="gap-8" class="bg-comic-blue-500 comic-gap-8 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-8 (8 × dot)</p>
  </div>
  <div>
    <div data-test="gap-16" class="bg-comic-blue-500 comic-gap-16 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-16 (16 × dot)</p>
  </div>
</div>

## Dot size (comic-dot-\*)

Using `bg-comic-red-500 comic-gap-4`.

<div class="grid grid-cols-5 gap-3 my-6">
  <div>
    <div data-test="dot-0.5" class="bg-comic-red-500 comic-dot-0.5 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">dot-0.5</p>
  </div>
  <div>
    <div data-test="dot-1" class="bg-comic-red-500 comic-dot-1 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">dot-1</p>
  </div>
  <div>
    <div data-test="dot-1.5" class="bg-comic-red-500 comic-dot-1.5 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">dot-1.5</p>
  </div>
  <div>
    <div data-test="dot-2" class="bg-comic-red-500 comic-dot-2 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">dot-2</p>
  </div>
  <div>
    <div data-test="dot-3" class="bg-comic-red-500 comic-dot-3 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">dot-3</p>
  </div>
</div>

## Bleed (comic-bleed-\*)

Using `bg-comic-red-500 comic-gap-4`.

<div class="grid grid-cols-5 gap-3 my-6">
  <div>
    <div data-test="bleed-0" class="bg-comic-red-500 comic-bleed-0 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bleed-0 (crisp)</p>
  </div>
  <div>
    <div data-test="bleed-0.5" class="bg-comic-red-500 comic-bleed-0.5 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bleed-0.5</p>
  </div>
  <div>
    <div data-test="bleed-1" class="bg-comic-red-500 comic-bleed-1 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bleed-1</p>
  </div>
  <div>
    <div data-test="bleed-1.5" class="bg-comic-red-500 comic-bleed-1.5 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bleed-1.5</p>
  </div>
  <div>
    <div data-test="bleed-2" class="bg-comic-red-500 comic-bleed-2 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bleed-2</p>
  </div>
</div>

## Opacity (bg-comic-\*/opacity)

All using `bg-comic-red-500` with varying opacity modifiers. The white background and all dot layers fade together.

<div class="grid grid-cols-6 gap-3 my-6">
  <div>
    <div data-test="opacity-100" class="bg-comic-red-500 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">100% (default)</p>
  </div>
  <div>
    <div data-test="opacity-75" class="bg-comic-red-500/75 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">/75</p>
  </div>
  <div>
    <div data-test="opacity-50" class="bg-comic-red-500/50 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">/50</p>
  </div>
  <div>
    <div data-test="opacity-25" class="bg-comic-red-500/25 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">/25</p>
  </div>
  <div>
    <div data-test="opacity-10" class="bg-comic-red-500/10 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">/10</p>
  </div>
  <div>
    <div data-test="opacity-0" class="bg-comic-red-500/0 h-28 rounded-lg border border-gray-200"></div>
    <p class="text-xs font-mono text-center mt-1">/0</p>
  </div>
</div>

### Opacity over colored backgrounds

Verifies the white background becomes transparent, letting underlying content show through.

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="opacity-over-gradient" class="relative h-28 rounded-lg overflow-hidden">
      <div class="absolute inset-0 bg-linear-to-br from-sky-400 to-indigo-600"></div>
      <div class="absolute inset-0 bg-comic-black/50"></div>
    </div>
    <p class="text-xs font-mono text-center mt-1">black/50 over gradient</p>
  </div>
  <div>
    <div data-test="opacity-over-solid" class="relative h-28 rounded-lg overflow-hidden">
      <div class="absolute inset-0 bg-amber-400"></div>
      <div class="absolute inset-0 bg-comic-blue-500/40"></div>
    </div>
    <p class="text-xs font-mono text-center mt-1">blue-500/40 over amber</p>
  </div>
  <div>
    <div data-test="opacity-over-red" class="relative h-28 rounded-lg overflow-hidden">
      <div class="absolute inset-0 bg-red-500"></div>
      <div class="absolute inset-0 bg-comic-emerald-500/60"></div>
    </div>
    <p class="text-xs font-mono text-center mt-1">emerald-500/60 over red</p>
  </div>
  <div>
    <div data-test="opacity-over-dark" class="relative h-28 rounded-lg overflow-hidden">
      <div class="absolute inset-0 bg-gray-900"></div>
      <div class="absolute inset-0 bg-comic-yellow-400/30"></div>
    </div>
    <p class="text-xs font-mono text-center mt-1">yellow-400/30 over dark</p>
  </div>
</div>

## Arbitrary values

<div class="grid grid-cols-3 gap-3 my-6">
  <div>
    <div data-test="arbitrary-color" class="bg-comic-[#ff6600] h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-comic-[#ff6600]</p>
  </div>
  <div>
    <div data-test="arbitrary-dot" class="bg-comic-blue-500 comic-dot-[3px] comic-gap-8 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">dot-[3px]</p>
  </div>
  <div>
    <div data-test="arbitrary-gap" class="bg-comic-blue-500 comic-gap-[12] h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">gap-[12]</p>
  </div>
</div>

## Paper (comic-paper-\*)

Each subject sits beside the reference it must paint identically. `bg-comic-white` lays no ink, so only the paper shows.

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="paper-amber" class="bg-comic-white comic-paper-amber-200 h-28 rounded-lg"></div>
    <div data-test="paper-amber-reference" class="bg-amber-200 h-8 rounded-lg mt-1"></div>
    <p class="text-xs font-mono text-center mt-1">comic-paper-amber-200</p>
  </div>
  <div>
    <div class="relative h-28 rounded-lg overflow-hidden bg-amber-400">
      <div data-test="paper-transparent" class="absolute inset-0 bg-comic-white comic-paper-transparent"></div>
    </div>
    <div data-test="paper-transparent-reference" class="bg-amber-400 h-8 rounded-lg mt-1"></div>
    <p class="text-xs font-mono text-center mt-1">comic-paper-transparent over amber</p>
  </div>
  <div>
    <div class="relative h-28 rounded-lg overflow-hidden bg-white">
      <div data-test="paper-alpha" class="absolute inset-0 bg-comic-white comic-paper-black/50"></div>
    </div>
    <div class="relative h-8 rounded-lg overflow-hidden bg-white mt-1">
      <div data-test="paper-alpha-reference" class="absolute inset-0 bg-black/50"></div>
    </div>
    <p class="text-xs font-mono text-center mt-1">comic-paper-black/50 over white</p>
  </div>
  <div>
    <div class="comic-paper-black p-4 rounded-lg bg-gray-200">
      <div data-test="paper-nested" class="bg-comic-white h-20 rounded-lg"></div>
    </div>
    <div data-test="paper-nested-reference" class="bg-white h-8 rounded-lg mt-1"></div>
    <p class="text-xs font-mono text-center mt-1">inside comic-paper-black</p>
  </div>
</div>

## Position anchor (bg-position)

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="anchor-default" class="bg-comic-blue-500 comic-dot-2 comic-gap-4 h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">no position</p>
  </div>
  <div>
    <div data-test="anchor-center" class="bg-comic-blue-500 comic-dot-2 comic-gap-4 bg-center h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-center</p>
  </div>
  <div>
    <div data-test="anchor-bottom-right" class="bg-comic-blue-500 comic-dot-2 comic-gap-4 bg-bottom-right h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-bottom-right</p>
  </div>
  <div>
    <div data-test="anchor-arbitrary" class="bg-comic-blue-500 comic-dot-2 comic-gap-4 bg-position-[10px_4px] h-28 rounded-lg"></div>
    <p class="text-xs font-mono text-center mt-1">bg-position-[10px_4px]</p>
  </div>
</div>

## Screen registration

One ink per layer, each at 20% coverage, stacked with `mix-blend-multiply`. Dot 6px, no bleed and gap 4 × dot make a 36px cell; a full dot would span 12px of it. The inks sit a knight's move apart, a fifth of the cell across and two fifths down, and the fifth spot stays empty.

<div class="grid grid-cols-5 gap-3 my-6">
  <div class="col-span-5">
    <div data-test="registration" class="relative isolate size-[288px] bg-white border border-gray-300">
      <div data-test="registration-c" class="absolute inset-0 mix-blend-multiply bg-comic-[#ccffff] comic-paper-transparent comic-dot-[6px] comic-bleed-0 comic-gap-4"></div>
      <div data-test="registration-m" class="absolute inset-0 mix-blend-multiply bg-comic-[#ffccff] comic-paper-transparent comic-dot-[6px] comic-bleed-0 comic-gap-4"></div>
      <div data-test="registration-y" class="absolute inset-0 mix-blend-multiply bg-comic-[#ffffcc] comic-paper-transparent comic-dot-[6px] comic-bleed-0 comic-gap-4"></div>
      <div data-test="registration-k" class="absolute inset-0 mix-blend-multiply bg-comic-[#cccccc] comic-paper-transparent comic-dot-[6px] comic-bleed-0 comic-gap-4"></div>
    </div>
    <div class="text-xs font-mono mt-1">C + M + Y + K, each at 20%</div>
  </div>
  <div>
    <div data-test="registration-c-alone" class="size-[144px] bg-comic-[#ccffff] comic-dot-[6px] comic-bleed-0 comic-gap-4 border border-gray-300"></div>
    <div class="text-xs font-mono mt-1">C alone</div>
  </div>
  <div>
    <div data-test="registration-m-alone" class="size-[144px] bg-comic-[#ffccff] comic-dot-[6px] comic-bleed-0 comic-gap-4 border border-gray-300"></div>
    <div class="text-xs font-mono mt-1">M alone</div>
  </div>
  <div>
    <div data-test="registration-y-alone" class="size-[144px] bg-comic-[#ffffcc] comic-dot-[6px] comic-bleed-0 comic-gap-4 border border-gray-300"></div>
    <div class="text-xs font-mono mt-1">Y alone</div>
  </div>
  <div>
    <div data-test="registration-k-alone" class="size-[144px] bg-comic-[#cccccc] comic-dot-[6px] comic-bleed-0 comic-gap-4 border border-gray-300"></div>
    <div class="text-xs font-mono mt-1">K alone</div>
  </div>
</div>

## Full coverage

Pure cyan is 100% cyan ink. Dot 8px and gap 0 make a 16px cell; a full dot is 8px in radius, so it reaches the cell edge and no further.

<div class="grid grid-cols-2 gap-3 my-6">
  <div>
    <div data-test="full-touch" class="size-[160px] bg-comic-[#00ffff] comic-dot-2 comic-gap-0 comic-bleed-0"></div>
    <div class="text-xs font-mono mt-1">bleed-0, dots touch</div>
  </div>
  <div>
    <div data-test="full-bleed" class="size-[160px] bg-comic-[#00ffff] comic-dot-2 comic-gap-0 comic-bleed-2"></div>
    <div class="text-xs font-mono mt-1">bleed-2, feather fills the paper</div>
  </div>
</div>

## Dot + gap combinations (color: blue)

<div class="my-6">
  <h3 class="text-sm font-mono mb-2">dot: 0.5px</h3>
  <div class="grid grid-cols-5 gap-3 mb-6">
    <div>
      <div data-test="d05-g1" class="bg-comic-blue-500 comic-dot-[0.5px] comic-bleed-2 comic-gap-1 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-1 (1 × dot)</p>
    </div>
    <div>
      <div data-test="d05-g2" class="bg-comic-blue-500 comic-dot-[0.5px] comic-bleed-2 comic-gap-2 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-2 (2 × dot)</p>
    </div>
    <div>
      <div data-test="d05-g4" class="bg-comic-blue-500 comic-dot-[0.5px] comic-bleed-2 comic-gap-4 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-4 (4 × dot)</p>
    </div>
    <div>
      <div data-test="d05-g8" class="bg-comic-blue-500 comic-dot-[0.5px] comic-bleed-2 comic-gap-8 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-8 (8 × dot)</p>
    </div>
    <div>
      <div data-test="d05-g16" class="bg-comic-blue-500 comic-dot-[0.5px] comic-bleed-2 comic-gap-16 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-16 (16 × dot)</p>
    </div>
  </div>

  <h3 class="text-sm font-mono mb-2">dot: 1px</h3>
  <div class="grid grid-cols-5 gap-3 mb-6">
    <div>
      <div data-test="d1-g1" class="bg-comic-blue-500 comic-dot-[1px] comic-bleed-2 comic-gap-1 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-1 (1 × dot)</p>
    </div>
    <div>
      <div data-test="d1-g2" class="bg-comic-blue-500 comic-dot-[1px] comic-bleed-2 comic-gap-2 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-2 (2 × dot)</p>
    </div>
    <div>
      <div data-test="d1-g4" class="bg-comic-blue-500 comic-dot-[1px] comic-bleed-2 comic-gap-4 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-4 (4 × dot)</p>
    </div>
    <div>
      <div data-test="d1-g8" class="bg-comic-blue-500 comic-dot-[1px] comic-bleed-2 comic-gap-8 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-8 (8 × dot)</p>
    </div>
    <div>
      <div data-test="d1-g16" class="bg-comic-blue-500 comic-dot-[1px] comic-bleed-2 comic-gap-16 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-16 (16 × dot)</p>
    </div>
  </div>

  <h3 class="text-sm font-mono mb-2">dot: 2px</h3>
  <div class="grid grid-cols-5 gap-3 mb-6">
    <div>
      <div data-test="d2-g2" class="bg-comic-blue-500 comic-dot-[2px] comic-bleed-[1.5] comic-gap-2 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-2 (2 × dot)</p>
    </div>
    <div>
      <div data-test="d2-g4" class="bg-comic-blue-500 comic-dot-[2px] comic-bleed-[1.5] comic-gap-4 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-4 (4 × dot)</p>
    </div>
    <div>
      <div data-test="d2-g8" class="bg-comic-blue-500 comic-dot-[2px] comic-bleed-[1.5] comic-gap-8 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-8 (8 × dot)</p>
    </div>
    <div>
      <div data-test="d2-g16" class="bg-comic-blue-500 comic-dot-[2px] comic-bleed-[1.5] comic-gap-16 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-16 (16 × dot)</p>
    </div>
    <div>
      <div data-test="d2-g24" class="bg-comic-blue-500 comic-dot-[2px] comic-bleed-[1.5] comic-gap-[12] h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-[12]</p>
    </div>
  </div>

  <h3 class="text-sm font-mono mb-2">dot: 3px</h3>
  <div class="grid grid-cols-5 gap-3 mb-6">
    <div>
      <div data-test="d3-g2" class="bg-comic-blue-500 comic-dot-[3px] comic-bleed-[1.25] comic-gap-2 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-2 (2 × dot)</p>
    </div>
    <div>
      <div data-test="d3-g4" class="bg-comic-blue-500 comic-dot-[3px] comic-bleed-[1.25] comic-gap-4 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-4 (4 × dot)</p>
    </div>
    <div>
      <div data-test="d3-g8" class="bg-comic-blue-500 comic-dot-[3px] comic-bleed-[1.25] comic-gap-8 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-8 (8 × dot)</p>
    </div>
    <div>
      <div data-test="d3-g16" class="bg-comic-blue-500 comic-dot-[3px] comic-bleed-[1.25] comic-gap-16 h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-16 (16 × dot)</p>
    </div>
    <div>
      <div data-test="d3-g32" class="bg-comic-blue-500 comic-dot-[3px] comic-bleed-[1.25] comic-gap-[10.5] h-28 rounded-lg"></div>
      <p class="text-xs font-mono text-center mt-1">gap-[10.5]</p>
    </div>
  </div>
</div>

## Border gradients

Ben Day dots composing with border-gradient utilities on the same element.

### Linear border gradients

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="border-linear-r" class="bg-comic-blue-500 h-28 rounded-lg border-4 border-linear-to-r border-from-rose-500 border-to-cyan-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-linear-to-r</p>
  </div>
  <div>
    <div data-test="border-linear-b" class="bg-comic-red-500 h-28 rounded-lg border-4 border-linear-to-b border-from-amber-400 border-to-emerald-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-linear-to-b</p>
  </div>
  <div>
    <div data-test="border-linear-br" class="bg-comic-emerald-500 h-28 rounded-lg border-4 border-linear-to-br border-from-pink-500 border-to-violet-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-linear-to-br</p>
  </div>
  <div>
    <div data-test="border-linear-angle" class="bg-comic-purple-500 h-28 rounded-lg border-4 border-linear-45 border-from-sky-400 border-to-indigo-600"></div>
    <p class="text-xs font-mono text-center mt-1">border-linear-45</p>
  </div>
</div>

### Radial border gradients

<div class="grid grid-cols-3 gap-4 my-6">
  <div>
    <div data-test="border-radial" class="bg-comic-blue-500 h-28 rounded-lg border-4 border-radial border-from-rose-500 border-to-cyan-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-radial</p>
  </div>
  <div>
    <div data-test="border-radial-at" class="bg-comic-red-500 h-28 rounded-lg border-4 border-radial-[at_25%_25%] border-from-amber-400 border-to-purple-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-radial [at 25% 25%]</p>
  </div>
  <div>
    <div data-test="border-radial-top" class="bg-comic-emerald-500 h-28 rounded-lg border-4 border-radial-[at_top] border-from-emerald-400 border-to-blue-600"></div>
    <p class="text-xs font-mono text-center mt-1">border-radial [at top]</p>
  </div>
</div>

### Conic border gradients

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="border-conic-0" class="bg-comic-cyan-500 h-28 rounded-lg border-4 border-conic-0 border-from-rose-500 border-via-yellow-400 border-to-cyan-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-conic-0</p>
  </div>
  <div>
    <div data-test="border-conic-90" class="bg-comic-fuchsia-500 h-28 rounded-lg border-4 border-conic-90 border-from-pink-500 border-via-orange-400 border-to-violet-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-conic-90</p>
  </div>
  <div>
    <div data-test="border-conic-180" class="bg-comic-yellow-500 h-28 rounded-lg border-4 border-conic-180 border-from-emerald-400 border-via-sky-400 border-to-purple-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-conic-180</p>
  </div>
  <div>
    <div data-test="border-conic-neg" class="bg-comic-orange-500 h-28 rounded-lg border-4 -border-conic-45 border-from-amber-400 border-via-red-500 border-to-indigo-500"></div>
    <p class="text-xs font-mono text-center mt-1">-border-conic-45</p>
  </div>
</div>

### Border spin

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="border-spin-default" class="bg-comic-blue-500 h-28 rounded-lg border-4 border-conic-0 border-spin border-from-rose-500 border-via-yellow-400 border-to-cyan-500"></div>
    <p class="text-xs font-mono text-center mt-1">border-spin</p>
  </div>
  <div>
    <div data-test="border-spin-fast" class="bg-comic-red-500 h-28 rounded-lg border-4 border-conic-0 border-spin border-spin-duration-[500ms] border-from-pink-500 border-to-violet-500"></div>
    <p class="text-xs font-mono text-center mt-1">spin 500ms</p>
  </div>
  <div>
    <div data-test="border-spin-slow" class="bg-comic-emerald-500 h-28 rounded-lg border-4 border-conic-0 border-spin border-spin-duration-3 border-from-emerald-400 border-to-blue-500"></div>
    <p class="text-xs font-mono text-center mt-1">spin 3s</p>
  </div>
  <div>
    <div data-test="border-spin-longer" class="bg-comic-purple-500 h-28 rounded-lg border-4 border-conic/longer border-conic-0 border-spin border-from-red-500 border-to-blue-500"></div>
    <p class="text-xs font-mono text-center mt-1">spin /longer</p>
  </div>
</div>

### Border via colors

<div class="grid grid-cols-3 gap-4 my-6">
  <div>
    <div data-test="border-via-linear" class="bg-comic-blue-500 h-28 rounded-lg border-4 border-linear-to-r border-from-rose-500 border-via-yellow-400 border-to-cyan-500"></div>
    <p class="text-xs font-mono text-center mt-1">linear from/via/to</p>
  </div>
  <div>
    <div data-test="border-via-conic" class="bg-comic-red-500 h-28 rounded-lg border-4 border-conic-0 border-from-indigo-500 border-via-pink-500 border-to-amber-400"></div>
    <p class="text-xs font-mono text-center mt-1">conic from/via/to</p>
  </div>
  <div>
    <div data-test="border-via-radial" class="bg-comic-emerald-500 h-28 rounded-lg border-4 border-radial border-from-emerald-400 border-via-purple-500 border-to-orange-400"></div>
    <p class="text-xs font-mono text-center mt-1">radial from/via/to</p>
  </div>
</div>

### Border gradient interpolation

<div class="grid grid-cols-4 gap-3 my-6">
  <div>
    <div data-test="border-interp-oklch" class="bg-comic-blue-500 h-28 rounded-lg border-4 border-linear-to-r/oklch border-from-red-500 border-to-blue-500"></div>
    <p class="text-xs font-mono text-center mt-1">/oklch</p>
  </div>
  <div>
    <div data-test="border-interp-hsl" class="bg-comic-red-500 h-28 rounded-lg border-4 border-linear-to-r/hsl border-from-red-500 border-to-blue-500"></div>
    <p class="text-xs font-mono text-center mt-1">/hsl</p>
  </div>
  <div>
    <div data-test="border-interp-longer" class="bg-comic-emerald-500 h-28 rounded-lg border-4 border-linear-to-r/longer border-from-red-500 border-to-blue-500"></div>
    <p class="text-xs font-mono text-center mt-1">/longer</p>
  </div>
  <div>
    <div data-test="border-interp-shorter" class="bg-comic-purple-500 h-28 rounded-lg border-4 border-linear-to-r/shorter border-from-red-500 border-to-blue-500"></div>
    <p class="text-xs font-mono text-center mt-1">/shorter</p>
  </div>
</div>

### Dot variations + border gradients

Different dot sizes and bleed settings with border gradients.

<div class="grid grid-cols-3 gap-4 my-6">
  <div>
    <div data-test="fine-dots-border" class="bg-comic-orange-500 comic-dot-0.5 comic-gap-2 comic-bleed-0 h-28 rounded-lg border-4 border-linear-to-br border-from-rose-500 border-via-amber-400 border-to-emerald-500"></div>
    <p class="text-xs font-mono text-center mt-1">fine crisp + border via</p>
  </div>
  <div>
    <div data-test="large-dots-border" class="bg-comic-purple-500 comic-dot-2 comic-gap-8 comic-bleed-1 h-28 rounded-lg border-4 border-conic-0 border-spin border-from-sky-400 border-via-violet-500 border-to-sky-400"></div>
    <p class="text-xs font-mono text-center mt-1">large dots + border-spin</p>
  </div>
  <div>
    <div data-test="soft-dots-border" class="bg-comic-cyan-500 comic-dot-1.5 comic-gap-4 comic-bleed-2 h-28 rounded-lg border-4 border-radial border-from-pink-500 border-to-indigo-500"></div>
    <p class="text-xs font-mono text-center mt-1">soft bleed + border-radial</p>
  </div>
</div>

## Shapes

The dot grid stays anchored to the box; the shape only clips it.

<div class="grid grid-cols-3 gap-4 my-6">
  <div>
    <div data-test="shape-css-shape" class="bg-comic-blue-500 comic-dot-1.5 h-40 [clip-path:shape(from_50%_0%,line_to_100%_100%,curve_to_0%_100%_with_50%_40%,close)]"></div>
    <p class="text-xs font-mono text-center mt-1">clip-path: shape()</p>
  </div>
  <div>
    <div data-test="shape-polygon" class="bg-comic-red-500 comic-dot-1.5 h-40 [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]"></div>
    <p class="text-xs font-mono text-center mt-1">clip-path: polygon()</p>
  </div>
  <div>
    <div data-test="shape-mask-svg" class="bg-comic-fuchsia-500 comic-dot-1.5 h-40 mask-[url(/tw-jib-css/comic-mask-heart.svg)] mask-contain mask-center mask-no-repeat"></div>
    <p class="text-xs font-mono text-center mt-1">mask: SVG file</p>
  </div>
  <div>
    <div data-test="shape-corner-shape" class="bg-comic-green-500 comic-dot-1.5 h-40 rounded-[40px] [corner-shape:squircle]"></div>
    <p class="text-xs font-mono text-center mt-1">corner-shape: squircle (Chromium)</p>
  </div>
  <div>
    <svg data-test="shape-svg-root" class="bg-comic-yellow-500 comic-dot-1.5 block w-full h-40 [clip-path:url(#comic-shape-star-root)]" viewBox="0 0 200 160" preserveAspectRatio="none">
      <clipPath id="comic-shape-star-root" clipPathUnits="objectBoundingBox">
        <path d="M.5 .03 .64 .38 .95 .41 .71 .66 .79 .97 .5 .78 .21 .97 .29 .66 .05 .41 .36 .38z" />
      </clipPath>
    </svg>
    <p class="text-xs font-mono text-center mt-1">svg root + clipPath</p>
  </div>
  <div>
    <svg class="block mx-auto w-[200px] h-40">
      <clipPath id="comic-shape-star-object" clipPathUnits="objectBoundingBox">
        <path d="M.5 .03 .64 .38 .95 .41 .71 .66 .79 .97 .5 .78 .21 .97 .29 .66 .05 .41 .36 .38z" />
      </clipPath>
      <foreignObject width="200" height="160" clip-path="url(#comic-shape-star-object)">
        <div xmlns="http://www.w3.org/1999/xhtml" data-test="shape-foreign-object" class="bg-comic-cyan-500 comic-dot-1.5 w-full h-full"></div>
      </foreignObject>
    </svg>
    <p class="text-xs font-mono text-center mt-1">foreignObject in an SVG</p>
  </div>
</div>

## Side-by-side: solid vs Ben Day, all Tailwind colors

<div class="grid grid-cols-[auto_1fr_1fr] gap-x-3 gap-y-1 items-center my-6">
  <p class="text-xs font-mono font-bold">Color</p>
  <p class="text-xs font-mono font-bold text-center">Solid</p>
  <p class="text-xs font-mono font-bold text-center">Ben Day</p>

  <p class="text-xs font-mono">slate-500</p>
  <div class="h-16 rounded-lg bg-slate-500"></div>
  <div data-test="compare-slate" class="bg-comic-slate-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">gray-500</p>
  <div class="h-16 rounded-lg bg-gray-500"></div>
  <div data-test="compare-gray" class="bg-comic-gray-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">zinc-500</p>
  <div class="h-16 rounded-lg bg-zinc-500"></div>
  <div data-test="compare-zinc" class="bg-comic-zinc-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">neutral-500</p>
  <div class="h-16 rounded-lg bg-neutral-500"></div>
  <div data-test="compare-neutral" class="bg-comic-neutral-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">stone-500</p>
  <div class="h-16 rounded-lg bg-stone-500"></div>
  <div data-test="compare-stone" class="bg-comic-stone-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">red-500</p>
  <div class="h-16 rounded-lg bg-red-500"></div>
  <div data-test="compare-red" class="bg-comic-red-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">orange-500</p>
  <div class="h-16 rounded-lg bg-orange-500"></div>
  <div data-test="compare-orange" class="bg-comic-orange-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">amber-500</p>
  <div class="h-16 rounded-lg bg-amber-500"></div>
  <div data-test="compare-amber" class="bg-comic-amber-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">yellow-500</p>
  <div class="h-16 rounded-lg bg-yellow-500"></div>
  <div data-test="compare-yellow" class="bg-comic-yellow-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">lime-500</p>
  <div class="h-16 rounded-lg bg-lime-500"></div>
  <div data-test="compare-lime" class="bg-comic-lime-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">green-500</p>
  <div class="h-16 rounded-lg bg-green-500"></div>
  <div data-test="compare-green" class="bg-comic-green-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">emerald-500</p>
  <div class="h-16 rounded-lg bg-emerald-500"></div>
  <div data-test="compare-emerald" class="bg-comic-emerald-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">teal-500</p>
  <div class="h-16 rounded-lg bg-teal-500"></div>
  <div data-test="compare-teal" class="bg-comic-teal-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">cyan-500</p>
  <div class="h-16 rounded-lg bg-cyan-500"></div>
  <div data-test="compare-cyan" class="bg-comic-cyan-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">sky-500</p>
  <div class="h-16 rounded-lg bg-sky-500"></div>
  <div data-test="compare-sky" class="bg-comic-sky-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">blue-500</p>
  <div class="h-16 rounded-lg bg-blue-500"></div>
  <div data-test="compare-blue" class="bg-comic-blue-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">indigo-500</p>
  <div class="h-16 rounded-lg bg-indigo-500"></div>
  <div data-test="compare-indigo" class="bg-comic-indigo-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">violet-500</p>
  <div class="h-16 rounded-lg bg-violet-500"></div>
  <div data-test="compare-violet" class="bg-comic-violet-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">purple-500</p>
  <div class="h-16 rounded-lg bg-purple-500"></div>
  <div data-test="compare-purple" class="bg-comic-purple-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">fuchsia-500</p>
  <div class="h-16 rounded-lg bg-fuchsia-500"></div>
  <div data-test="compare-fuchsia" class="bg-comic-fuchsia-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">pink-500</p>
  <div class="h-16 rounded-lg bg-pink-500"></div>
  <div data-test="compare-pink" class="bg-comic-pink-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">rose-500</p>
  <div class="h-16 rounded-lg bg-rose-500"></div>
  <div data-test="compare-rose" class="bg-comic-rose-500 h-16 rounded-lg"></div>
</div>

## Full scale: blue 50–950

<div class="grid grid-cols-[auto_1fr_1fr] gap-x-3 gap-y-1 items-center my-6">
  <p class="text-xs font-mono font-bold">Shade</p>
  <p class="text-xs font-mono font-bold text-center">Solid</p>
  <p class="text-xs font-mono font-bold text-center">Ben Day</p>

  <p class="text-xs font-mono">50</p>
  <div class="h-16 rounded-lg bg-blue-50"></div>
  <div data-test="blue-50" class="bg-comic-blue-50 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">100</p>
  <div class="h-16 rounded-lg bg-blue-100"></div>
  <div data-test="blue-100" class="bg-comic-blue-100 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">200</p>
  <div class="h-16 rounded-lg bg-blue-200"></div>
  <div data-test="blue-200" class="bg-comic-blue-200 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">300</p>
  <div class="h-16 rounded-lg bg-blue-300"></div>
  <div data-test="blue-300" class="bg-comic-blue-300 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">400</p>
  <div class="h-16 rounded-lg bg-blue-400"></div>
  <div data-test="blue-400" class="bg-comic-blue-400 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">500</p>
  <div class="h-16 rounded-lg bg-blue-500"></div>
  <div data-test="blue-500" class="bg-comic-blue-500 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">600</p>
  <div class="h-16 rounded-lg bg-blue-600"></div>
  <div data-test="blue-600" class="bg-comic-blue-600 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">700</p>
  <div class="h-16 rounded-lg bg-blue-700"></div>
  <div data-test="blue-700" class="bg-comic-blue-700 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">800</p>
  <div class="h-16 rounded-lg bg-blue-800"></div>
  <div data-test="blue-800" class="bg-comic-blue-800 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">900</p>
  <div class="h-16 rounded-lg bg-blue-900"></div>
  <div data-test="blue-900" class="bg-comic-blue-900 h-16 rounded-lg"></div>

  <p class="text-xs font-mono">950</p>
  <div class="h-16 rounded-lg bg-blue-950"></div>
  <div data-test="blue-950" class="bg-comic-blue-950 h-16 rounded-lg"></div>
</div>

## Buttons: 200, 500 and 800 shades

Comic texture behind a flat `bg-*` button colour: dot 1px, no gap, no bleed; `hover:comic-dot-1` zooms the screen.

<div class="grid grid-cols-[repeat(7,auto)] justify-start items-center whitespace-nowrap overflow-x-auto my-6">
  <div data-test="button-red-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-200">bg-red-200</div>
  <div data-test="button-orange-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-200">bg-orange-200</div>
  <div data-test="button-yellow-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-200">bg-yellow-200</div>
  <div data-test="button-green-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-200">bg-green-200</div>
  <div data-test="button-blue-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-200">bg-blue-200</div>
  <div data-test="button-purple-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-200">bg-purple-200</div>
  <div data-test="button-neutral-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-200">bg-neutral-200</div>
  <div data-test="button-red-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-500">bg-red-500</div>
  <div data-test="button-orange-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-500">bg-orange-500</div>
  <div data-test="button-yellow-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-500">bg-yellow-500</div>
  <div data-test="button-green-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-500">bg-green-500</div>
  <div data-test="button-blue-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-500">bg-blue-500</div>
  <div data-test="button-purple-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-500">bg-purple-500</div>
  <div data-test="button-neutral-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-500">bg-neutral-500</div>
  <div data-test="button-red-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-800">bg-red-800</div>
  <div data-test="button-orange-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-800">bg-orange-800</div>
  <div data-test="button-yellow-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-800">bg-yellow-800</div>
  <div data-test="button-green-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-800">bg-green-800</div>
  <div data-test="button-blue-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-800">bg-blue-800</div>
  <div data-test="button-purple-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-800">bg-purple-800</div>
  <div data-test="button-neutral-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-800">bg-neutral-800</div>
</div>

## Buttons: default offset at gaps 0, 1 and 2

The library adds 5/16px to every dot. These use the default 1px dot with no `comic-dot-*` class.

<div class="text-xs font-mono mt-6">comic-gap-0, cell 5.25 device pixels at 2×</div>
<div data-test="buttons-default-gap-0" class="grid grid-cols-[repeat(7,auto)] justify-start items-center whitespace-nowrap overflow-x-auto my-2">
  <div data-test="button-default-gap-0-red-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-200">bg-red-200</div>
  <div data-test="button-default-gap-0-orange-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-200">bg-orange-200</div>
  <div data-test="button-default-gap-0-yellow-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-200">bg-yellow-200</div>
  <div data-test="button-default-gap-0-green-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-200">bg-green-200</div>
  <div data-test="button-default-gap-0-blue-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-200">bg-blue-200</div>
  <div data-test="button-default-gap-0-purple-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-200">bg-purple-200</div>
  <div data-test="button-default-gap-0-neutral-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-200">bg-neutral-200</div>
  <div data-test="button-default-gap-0-red-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-500">bg-red-500</div>
  <div data-test="button-default-gap-0-orange-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-500">bg-orange-500</div>
  <div data-test="button-default-gap-0-yellow-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-500">bg-yellow-500</div>
  <div data-test="button-default-gap-0-green-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-500">bg-green-500</div>
  <div data-test="button-default-gap-0-blue-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-500">bg-blue-500</div>
  <div data-test="button-default-gap-0-purple-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-500">bg-purple-500</div>
  <div data-test="button-default-gap-0-neutral-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-500">bg-neutral-500</div>
  <div data-test="button-default-gap-0-red-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-800">bg-red-800</div>
  <div data-test="button-default-gap-0-orange-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-800">bg-orange-800</div>
  <div data-test="button-default-gap-0-yellow-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-800">bg-yellow-800</div>
  <div data-test="button-default-gap-0-green-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-800">bg-green-800</div>
  <div data-test="button-default-gap-0-blue-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-800">bg-blue-800</div>
  <div data-test="button-default-gap-0-purple-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-800">bg-purple-800</div>
  <div data-test="button-default-gap-0-neutral-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-0 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-800">bg-neutral-800</div>
</div>
<div class="text-xs font-mono mt-6">comic-gap-1, cell 7.875 device pixels at 2×</div>
<div data-test="buttons-default-gap-1" class="grid grid-cols-[repeat(7,auto)] justify-start items-center whitespace-nowrap overflow-x-auto my-2">
  <div data-test="button-default-gap-1-red-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-200">bg-red-200</div>
  <div data-test="button-default-gap-1-orange-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-200">bg-orange-200</div>
  <div data-test="button-default-gap-1-yellow-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-200">bg-yellow-200</div>
  <div data-test="button-default-gap-1-green-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-200">bg-green-200</div>
  <div data-test="button-default-gap-1-blue-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-200">bg-blue-200</div>
  <div data-test="button-default-gap-1-purple-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-200">bg-purple-200</div>
  <div data-test="button-default-gap-1-neutral-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-200">bg-neutral-200</div>
  <div data-test="button-default-gap-1-red-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-500">bg-red-500</div>
  <div data-test="button-default-gap-1-orange-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-500">bg-orange-500</div>
  <div data-test="button-default-gap-1-yellow-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-500">bg-yellow-500</div>
  <div data-test="button-default-gap-1-green-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-500">bg-green-500</div>
  <div data-test="button-default-gap-1-blue-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-500">bg-blue-500</div>
  <div data-test="button-default-gap-1-purple-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-500">bg-purple-500</div>
  <div data-test="button-default-gap-1-neutral-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-500">bg-neutral-500</div>
  <div data-test="button-default-gap-1-red-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-800">bg-red-800</div>
  <div data-test="button-default-gap-1-orange-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-800">bg-orange-800</div>
  <div data-test="button-default-gap-1-yellow-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-800">bg-yellow-800</div>
  <div data-test="button-default-gap-1-green-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-800">bg-green-800</div>
  <div data-test="button-default-gap-1-blue-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-800">bg-blue-800</div>
  <div data-test="button-default-gap-1-purple-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-800">bg-purple-800</div>
  <div data-test="button-default-gap-1-neutral-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-1 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-800">bg-neutral-800</div>
</div>
<div class="text-xs font-mono mt-6">comic-gap-2, cell 10.5 device pixels at 2×</div>
<div data-test="buttons-default-gap-2" class="grid grid-cols-[repeat(7,auto)] justify-start items-center whitespace-nowrap overflow-x-auto my-2">
  <div data-test="button-default-gap-2-red-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-200">bg-red-200</div>
  <div data-test="button-default-gap-2-orange-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-200">bg-orange-200</div>
  <div data-test="button-default-gap-2-yellow-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-200">bg-yellow-200</div>
  <div data-test="button-default-gap-2-green-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-200">bg-green-200</div>
  <div data-test="button-default-gap-2-blue-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-200">bg-blue-200</div>
  <div data-test="button-default-gap-2-purple-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-200">bg-purple-200</div>
  <div data-test="button-default-gap-2-neutral-200" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-200">bg-neutral-200</div>
  <div data-test="button-default-gap-2-red-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-500">bg-red-500</div>
  <div data-test="button-default-gap-2-orange-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-500">bg-orange-500</div>
  <div data-test="button-default-gap-2-yellow-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-500">bg-yellow-500</div>
  <div data-test="button-default-gap-2-green-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-500">bg-green-500</div>
  <div data-test="button-default-gap-2-blue-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-500">bg-blue-500</div>
  <div data-test="button-default-gap-2-purple-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-500">bg-purple-500</div>
  <div data-test="button-default-gap-2-neutral-500" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-500">bg-neutral-500</div>
  <div data-test="button-default-gap-2-red-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-red-800">bg-red-800</div>
  <div data-test="button-default-gap-2-orange-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-orange-800">bg-orange-800</div>
  <div data-test="button-default-gap-2-yellow-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-yellow-800">bg-yellow-800</div>
  <div data-test="button-default-gap-2-green-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-green-800">bg-green-800</div>
  <div data-test="button-default-gap-2-blue-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-blue-800">bg-blue-800</div>
  <div data-test="button-default-gap-2-purple-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-purple-800">bg-purple-800</div>
  <div data-test="button-default-gap-2-neutral-800" class="comic-button bg-center mix-blend-multiply [.comic-button]:bg-comic-(--jib-background-color) comic-gap-2 hover:comic-dot-1 comic-bleed-0 [.comic-button]:[transition-property:--jib-ripple-distance,--jib-ripple-color-mix,--jib-ripple-opacity,--jib-comic-dot,--jib-comic-bleed,--jib-comic-gap] text-lg px-4 py-2 mx-2 my-2 cursor-pointer bg-ripple ripple-position-(--ripple-position) ripple-color-black/20 border-black border-[0.125em] text-contrast-max [-webkit-text-stroke-color:contrast-color(var(--jib-text-color))] [-webkit-text-stroke-width:0.25em] [paint-order:stroke_fill] font-comic font-light bg-neutral-800">bg-neutral-800</div>
</div>

## Small dots keep their hue

Flat colour beside its comic at the default 1px dot, gap 0 and bleed 0, where a dot spans only a few device pixels. No text, so every pixel in the swatch is ink or paper.

<div class="grid grid-cols-[auto_1fr_1fr] gap-x-3 gap-y-1 items-center my-6">
  <div class="text-xs font-mono">red-200</div>
  <div data-test="hue-red-200-reference" class="h-12 bg-red-200"></div>
  <div data-test="hue-red-200" class="h-12 bg-comic-red-200 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">red-500</div>
  <div data-test="hue-red-500-reference" class="h-12 bg-red-500"></div>
  <div data-test="hue-red-500" class="h-12 bg-comic-red-500 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">red-800</div>
  <div data-test="hue-red-800-reference" class="h-12 bg-red-800"></div>
  <div data-test="hue-red-800" class="h-12 bg-comic-red-800 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">orange-200</div>
  <div data-test="hue-orange-200-reference" class="h-12 bg-orange-200"></div>
  <div data-test="hue-orange-200" class="h-12 bg-comic-orange-200 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">orange-500</div>
  <div data-test="hue-orange-500-reference" class="h-12 bg-orange-500"></div>
  <div data-test="hue-orange-500" class="h-12 bg-comic-orange-500 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">orange-800</div>
  <div data-test="hue-orange-800-reference" class="h-12 bg-orange-800"></div>
  <div data-test="hue-orange-800" class="h-12 bg-comic-orange-800 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">yellow-200</div>
  <div data-test="hue-yellow-200-reference" class="h-12 bg-yellow-200"></div>
  <div data-test="hue-yellow-200" class="h-12 bg-comic-yellow-200 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">yellow-500</div>
  <div data-test="hue-yellow-500-reference" class="h-12 bg-yellow-500"></div>
  <div data-test="hue-yellow-500" class="h-12 bg-comic-yellow-500 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">yellow-800</div>
  <div data-test="hue-yellow-800-reference" class="h-12 bg-yellow-800"></div>
  <div data-test="hue-yellow-800" class="h-12 bg-comic-yellow-800 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">green-200</div>
  <div data-test="hue-green-200-reference" class="h-12 bg-green-200"></div>
  <div data-test="hue-green-200" class="h-12 bg-comic-green-200 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">green-500</div>
  <div data-test="hue-green-500-reference" class="h-12 bg-green-500"></div>
  <div data-test="hue-green-500" class="h-12 bg-comic-green-500 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">green-800</div>
  <div data-test="hue-green-800-reference" class="h-12 bg-green-800"></div>
  <div data-test="hue-green-800" class="h-12 bg-comic-green-800 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">blue-200</div>
  <div data-test="hue-blue-200-reference" class="h-12 bg-blue-200"></div>
  <div data-test="hue-blue-200" class="h-12 bg-comic-blue-200 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">blue-500</div>
  <div data-test="hue-blue-500-reference" class="h-12 bg-blue-500"></div>
  <div data-test="hue-blue-500" class="h-12 bg-comic-blue-500 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">blue-800</div>
  <div data-test="hue-blue-800-reference" class="h-12 bg-blue-800"></div>
  <div data-test="hue-blue-800" class="h-12 bg-comic-blue-800 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">purple-200</div>
  <div data-test="hue-purple-200-reference" class="h-12 bg-purple-200"></div>
  <div data-test="hue-purple-200" class="h-12 bg-comic-purple-200 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">purple-500</div>
  <div data-test="hue-purple-500-reference" class="h-12 bg-purple-500"></div>
  <div data-test="hue-purple-500" class="h-12 bg-comic-purple-500 comic-gap-0 comic-bleed-0"></div>
  <div class="text-xs font-mono">purple-800</div>
  <div data-test="hue-purple-800-reference" class="h-12 bg-purple-800"></div>
  <div data-test="hue-purple-800" class="h-12 bg-comic-purple-800 comic-gap-0 comic-bleed-0"></div>
</div>
