---
title: Comic Dot and Gap Test Fixtures
layout: page
---

# Comic dot × gap test fixtures

Every `comic-dot-*` against every `comic-gap-*`. A page of their own: the full-page capture the [comic fixtures](./comic) are read through fails in WebKit on a page this long.

## Dot × gap: cell size

`bg-comic-blue-500` with no bleed, one block per `comic-dot-*` and one swatch per `comic-gap-*`. The tests read each swatch's computed cell.

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-0</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d0-g0" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d0-g1" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d0-g2" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d0-g4" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d0-g6" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d0-g8" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d0-g14" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d0-g16" class="h-48 bg-comic-blue-500 comic-dot-0 comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[0.25px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d0.25-g0" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g1" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g2" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g4" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g6" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g8" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g14" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d0.25-g16" class="h-48 bg-comic-blue-500 comic-dot-[0.25px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[0.5px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d0.5-g0" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g1" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g2" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g4" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g6" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g8" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g14" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d0.5-g16" class="h-48 bg-comic-blue-500 comic-dot-[0.5px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[1px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d1-g0" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d1-g1" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d1-g2" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d1-g4" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d1-g6" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d1-g8" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d1-g14" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d1-g16" class="h-48 bg-comic-blue-500 comic-dot-[1px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[1.5px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d1.5-g0" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g1" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g2" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g4" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g6" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g8" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g14" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d1.5-g16" class="h-48 bg-comic-blue-500 comic-dot-[1.5px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[2px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d2-g0" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d2-g1" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d2-g2" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d2-g4" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d2-g6" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d2-g8" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d2-g14" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d2-g16" class="h-48 bg-comic-blue-500 comic-dot-[2px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[3px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d3-g0" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d3-g1" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d3-g2" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d3-g4" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d3-g6" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d3-g8" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d3-g14" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d3-g16" class="h-48 bg-comic-blue-500 comic-dot-[3px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">comic-dot-[4px]</div>
  <div class="grid grid-cols-4 gap-3">
    <div>
      <div data-test="cell-d4-g0" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-0 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-0</div>
    </div>
    <div>
      <div data-test="cell-d4-g1" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-1 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-1</div>
    </div>
    <div>
      <div data-test="cell-d4-g2" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-2 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-2</div>
    </div>
    <div>
      <div data-test="cell-d4-g4" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-4 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-4</div>
    </div>
    <div>
      <div data-test="cell-d4-g6" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-6 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-6</div>
    </div>
    <div>
      <div data-test="cell-d4-g8" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-8 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-8</div>
    </div>
    <div>
      <div data-test="cell-d4-g14" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-14 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-14</div>
    </div>
    <div>
      <div data-test="cell-d4-g16" class="h-48 bg-comic-blue-500 comic-dot-[4px] comic-gap-16 comic-bleed-0"></div>
      <div class="text-xs font-mono text-center mt-1">gap-16</div>
    </div>
  </div>
</div>

## Dot × gap: hue and tone

Flat colour above its comic at each dot and gap, no bleed. Rows are `comic-dot-*`, columns are `comic-gap-*`. No text inside a swatch, so every pixel in it is ink or paper.

<div class="my-6">
  <div class="text-sm font-mono mb-2">orange-500</div>
  <div data-test="combo-orange-500-reference" class="h-12 mb-2 bg-orange-500"></div>
  <div class="grid grid-cols-[auto_repeat(5,1fr)] gap-x-2 gap-y-1 items-center">
    <div></div>
    <div class="text-xs font-mono text-center">gap-0</div>
    <div class="text-xs font-mono text-center">gap-1</div>
    <div class="text-xs font-mono text-center">gap-2</div>
    <div class="text-xs font-mono text-center">gap-4</div>
    <div class="text-xs font-mono text-center">gap-6</div>
    <div class="text-xs font-mono">comic-dot-[1px]</div>
    <div data-test="combo-orange-500-d1-g0" class="h-48 bg-comic-orange-500 comic-dot-[1px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1-g1" class="h-48 bg-comic-orange-500 comic-dot-[1px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1-g2" class="h-48 bg-comic-orange-500 comic-dot-[1px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1-g4" class="h-48 bg-comic-orange-500 comic-dot-[1px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1-g6" class="h-48 bg-comic-orange-500 comic-dot-[1px] comic-gap-6 comic-bleed-0"></div>
    <div class="text-xs font-mono">comic-dot-[1.5px]</div>
    <div data-test="combo-orange-500-d1.5-g0" class="h-48 bg-comic-orange-500 comic-dot-[1.5px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1.5-g1" class="h-48 bg-comic-orange-500 comic-dot-[1.5px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1.5-g2" class="h-48 bg-comic-orange-500 comic-dot-[1.5px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1.5-g4" class="h-48 bg-comic-orange-500 comic-dot-[1.5px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d1.5-g6" class="h-48 bg-comic-orange-500 comic-dot-[1.5px] comic-gap-6 comic-bleed-0"></div>
    <div class="text-xs font-mono">comic-dot-[2px]</div>
    <div data-test="combo-orange-500-d2-g0" class="h-48 bg-comic-orange-500 comic-dot-[2px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d2-g1" class="h-48 bg-comic-orange-500 comic-dot-[2px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d2-g2" class="h-48 bg-comic-orange-500 comic-dot-[2px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d2-g4" class="h-48 bg-comic-orange-500 comic-dot-[2px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-orange-500-d2-g6" class="h-48 bg-comic-orange-500 comic-dot-[2px] comic-gap-6 comic-bleed-0"></div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">green-500</div>
  <div data-test="combo-green-500-reference" class="h-12 mb-2 bg-green-500"></div>
  <div class="grid grid-cols-[auto_repeat(5,1fr)] gap-x-2 gap-y-1 items-center">
    <div></div>
    <div class="text-xs font-mono text-center">gap-0</div>
    <div class="text-xs font-mono text-center">gap-1</div>
    <div class="text-xs font-mono text-center">gap-2</div>
    <div class="text-xs font-mono text-center">gap-4</div>
    <div class="text-xs font-mono text-center">gap-6</div>
    <div class="text-xs font-mono">comic-dot-[1px]</div>
    <div data-test="combo-green-500-d1-g0" class="h-48 bg-comic-green-500 comic-dot-[1px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1-g1" class="h-48 bg-comic-green-500 comic-dot-[1px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1-g2" class="h-48 bg-comic-green-500 comic-dot-[1px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1-g4" class="h-48 bg-comic-green-500 comic-dot-[1px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1-g6" class="h-48 bg-comic-green-500 comic-dot-[1px] comic-gap-6 comic-bleed-0"></div>
    <div class="text-xs font-mono">comic-dot-[1.5px]</div>
    <div data-test="combo-green-500-d1.5-g0" class="h-48 bg-comic-green-500 comic-dot-[1.5px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1.5-g1" class="h-48 bg-comic-green-500 comic-dot-[1.5px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1.5-g2" class="h-48 bg-comic-green-500 comic-dot-[1.5px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1.5-g4" class="h-48 bg-comic-green-500 comic-dot-[1.5px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-green-500-d1.5-g6" class="h-48 bg-comic-green-500 comic-dot-[1.5px] comic-gap-6 comic-bleed-0"></div>
    <div class="text-xs font-mono">comic-dot-[2px]</div>
    <div data-test="combo-green-500-d2-g0" class="h-48 bg-comic-green-500 comic-dot-[2px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-green-500-d2-g1" class="h-48 bg-comic-green-500 comic-dot-[2px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-green-500-d2-g2" class="h-48 bg-comic-green-500 comic-dot-[2px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-green-500-d2-g4" class="h-48 bg-comic-green-500 comic-dot-[2px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-green-500-d2-g6" class="h-48 bg-comic-green-500 comic-dot-[2px] comic-gap-6 comic-bleed-0"></div>
  </div>
</div>

<div class="my-6">
  <div class="text-sm font-mono mb-2">blue-800</div>
  <div data-test="combo-blue-800-reference" class="h-12 mb-2 bg-blue-800"></div>
  <div class="grid grid-cols-[auto_repeat(5,1fr)] gap-x-2 gap-y-1 items-center">
    <div></div>
    <div class="text-xs font-mono text-center">gap-0</div>
    <div class="text-xs font-mono text-center">gap-1</div>
    <div class="text-xs font-mono text-center">gap-2</div>
    <div class="text-xs font-mono text-center">gap-4</div>
    <div class="text-xs font-mono text-center">gap-6</div>
    <div class="text-xs font-mono">comic-dot-[1px]</div>
    <div data-test="combo-blue-800-d1-g0" class="h-48 bg-comic-blue-800 comic-dot-[1px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1-g1" class="h-48 bg-comic-blue-800 comic-dot-[1px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1-g2" class="h-48 bg-comic-blue-800 comic-dot-[1px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1-g4" class="h-48 bg-comic-blue-800 comic-dot-[1px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1-g6" class="h-48 bg-comic-blue-800 comic-dot-[1px] comic-gap-6 comic-bleed-0"></div>
    <div class="text-xs font-mono">comic-dot-[1.5px]</div>
    <div data-test="combo-blue-800-d1.5-g0" class="h-48 bg-comic-blue-800 comic-dot-[1.5px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1.5-g1" class="h-48 bg-comic-blue-800 comic-dot-[1.5px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1.5-g2" class="h-48 bg-comic-blue-800 comic-dot-[1.5px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1.5-g4" class="h-48 bg-comic-blue-800 comic-dot-[1.5px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d1.5-g6" class="h-48 bg-comic-blue-800 comic-dot-[1.5px] comic-gap-6 comic-bleed-0"></div>
    <div class="text-xs font-mono">comic-dot-[2px]</div>
    <div data-test="combo-blue-800-d2-g0" class="h-48 bg-comic-blue-800 comic-dot-[2px] comic-gap-0 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d2-g1" class="h-48 bg-comic-blue-800 comic-dot-[2px] comic-gap-1 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d2-g2" class="h-48 bg-comic-blue-800 comic-dot-[2px] comic-gap-2 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d2-g4" class="h-48 bg-comic-blue-800 comic-dot-[2px] comic-gap-4 comic-bleed-0"></div>
    <div data-test="combo-blue-800-d2-g6" class="h-48 bg-comic-blue-800 comic-dot-[2px] comic-gap-6 comic-bleed-0"></div>
  </div>
</div>
