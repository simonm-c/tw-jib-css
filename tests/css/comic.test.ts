import { describe, test, expect } from 'vitest';
import { registration, suiteScenarios } from './helpers.js';

describe.each(suiteScenarios('comic'))('comic utilities, $name', ({ compile }) => {
  describe('bg-comic-*', () => {
    test('bg-comic-red-500 generates radial-gradient with multiply blend', async () => {
      const css = await compile('bg-comic-red-500');
      expect(css).toContain('radial-gradient');
      expect(css).toContain(
        'background-blend-mode: normal, multiply, multiply, multiply, multiply, normal, normal',
      );
    });

    test('bg-comic-red-500 extracts CMYK channels via relative color syntax', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');

      // Assert
      expect(css, 'cyan dots are not painted in srgb 0 1 1').toContain('srgb 0 1 1 /');
      expect(css, 'magenta dots are not painted in srgb 1 0 1').toContain('srgb 1 0 1 /');
      expect(css, 'yellow dots are not painted in srgb 1 1 0').toContain('srgb 1 1 0 /');
      expect(css, 'black dots are not painted in srgb 0 0 0').toContain('srgb 0 0 0 /');
    });

    test('bg-comic-red-500 paints its base layer from the paper slot, falling back to the theme paper', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');

      // Assert
      expect(
        css,
        'the base layer must read comic-paper-* first and the @theme default second, faded by the opacity modifier',
      ).toContain(
        'linear-gradient(oklch(from var(--jib-comic-paper-color, var(--jib-comic-paper)) l c h / calc(alpha * var(--jib-comic-opacity))) 0 0)',
      );
    });

    test('bg-comic-red-500 emits a white theme paper by default', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');

      // Assert
      expect(css, 'unconfigured projects keep printing on white paper').toMatch(
        /--jib-comic-paper: white;/,
      );
    });

    test('a project @theme replaces the paper default', async () => {
      // Arrange
      const extra = '@theme { --jib-comic-paper: #f4ead0; }';

      // Act
      const css = await compile('bg-comic-red-500', { extra });

      // Assert
      expect(css, 'the project-level paper must be what :root carries').toMatch(
        /--jib-comic-paper: #f4ead0;/,
      );
      expect(css, 'the library default must not survive beside the override').not.toMatch(
        /--jib-comic-paper: white;/,
      );
    });

    test('the paper slot neither inherits nor initialises', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500 comic-paper-red-100');
      const declaration = registration(css, '--jib-comic-paper-color');

      // Assert
      expect(declaration, 'the paper slot must be registered').toBeDefined();
      expect(declaration, "a nested comic must not print on its ancestor's paper").toContain(
        'inherits: false',
      );
      expect(
        declaration,
        'an initial value would win over the var() fallback and hide the theme paper',
      ).not.toContain('initial-value');
    });

    test('bg-comic-red-500/50 sets opacity modifier', async () => {
      const css = await compile('bg-comic-red-500/50');
      expect(css).toContain('0.01');
    });

    test.each([
      ['cyan', 'var(--jib-background-position-x) var(--jib-background-position-y)'],
      [
        'magenta',
        'calc(var(--jib-background-position-x) + var(--jib-comic-cell) / 5) calc(var(--jib-background-position-y) + var(--jib-comic-cell) * 2 / 5)',
      ],
      [
        'yellow',
        'calc(var(--jib-background-position-x) + var(--jib-comic-cell) * 2 / 5) calc(var(--jib-background-position-y) + var(--jib-comic-cell) * 4 / 5)',
      ],
      [
        'key',
        'calc(var(--jib-background-position-x) + var(--jib-comic-cell) * 3 / 5) calc(var(--jib-background-position-y) + var(--jib-comic-cell) / 5)',
      ],
    ])('the %s screen sits on the bg-position anchor plus its offset', async (screen, position) => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');

      // Assert
      expect(
        css,
        `the ${screen} dots must follow bg-position, or animating comic-dot grows them from the top left`,
      ).toContain(`) ${position} / var(--jib-comic-tile)`);
    });

    test('bg-comic-[#ff6600] accepts arbitrary color', async () => {
      const css = await compile('bg-comic-[#ff6600]');
      expect(css).toContain('radial-gradient');
      expect(css).toContain('#ff6600');
    });
  });

  describe('comic-dot-*', () => {
    test('comic-dot-2 sets the dot from the spacing scale', async () => {
      const css = await compile('comic-dot-2');
      expect(css).toContain('--jib-comic-dot');
    });

    test('comic-dot-[3px] accepts arbitrary length', async () => {
      const css = await compile('comic-dot-[3px]');
      expect(css).toContain('--jib-comic-dot: 3px');
    });

    test.each([0, 0.5, 1, 1.5, 2, 4, 8])(
      'comic-dot-%s multiplies the spacing scale',
      async (step) => {
        // Arrange
        // Act
        const css = await compile(`comic-dot-${step}`);

        // Assert
        expect(
          css,
          `comic-dot-${step} must stay a multiple of --spacing, so a project that resizes the scale resizes the dot`,
        ).toContain(`--jib-comic-dot: calc(var(--spacing) * ${step});`);
      },
    );

    test.each([
      '0px',
      '0.25px',
      '0.5px',
      '1px',
      '1.5px',
      '2px',
      '2.5px',
      '4px',
      '0.25rem',
      '0.1em',
    ])('comic-dot-[%s] reaches the slot unchanged', async (length) => {
      // Arrange
      // Act
      const css = await compile(`comic-dot-[${length}]`);

      // Assert
      expect(
        css,
        `comic-dot-[${length}] must write ${length} itself: the offset and the minimum belong to the drawn size`,
      ).toContain(`--jib-comic-dot: ${length};`);
    });

    test.each(['comic-dot-(--my-dot)', 'comic-dot-(length:--my-dot)'])(
      '%s reads the dot from a custom property',
      async (utility) => {
        // Arrange
        // Act
        const css = await compile(utility);

        // Assert
        expect(css, `${utility} must point the slot at --my-dot`).toContain(
          '--jib-comic-dot: var(--my-dot);',
        );
      },
    );

    test('comic-dot-foo is not a utility', async () => {
      // Arrange
      // Act
      const css = await compile('comic-dot-foo');

      // Assert
      expect(css, 'a bare word is neither a spacing step nor a length').not.toContain(
        '.comic-dot-foo',
      );
    });

    test('hover:comic-dot-[2px] writes the dot under the variant', async () => {
      // Arrange
      // Act
      const css = await compile('hover:comic-dot-[2px]');

      // Assert
      expect(css, 'the hover dot must sit inside the :hover rule').toMatch(
        /&:hover \{[^}]*--jib-comic-dot: 2px;/,
      );
    });

    test('the dot slot registers as a 1px length that does not inherit', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const declaration = registration(css, '--jib-comic-dot');

      // Assert
      expect(declaration, 'the dot slot must be registered').toBeDefined();
      expect(declaration, 'an unregistered dot cannot be transitioned').toContain(
        'syntax: "<length>"',
      );
      expect(declaration, 'a comic with no comic-dot-* class draws a 1px dot').toContain(
        'initial-value: 1px',
      );
      expect(declaration, "a nested comic must not take its ancestor's dot").toContain(
        'inherits: false',
      );
    });
  });

  describe('comic-bleed-*', () => {
    test('comic-bleed-2 sets bleed as a multiple of the dot', async () => {
      // Arrange
      // Act
      const css = await compile('comic-bleed-2');

      // Assert
      expect(css, 'bleed must be a bare number so the screen zooms with comic-dot').toContain(
        '--jib-comic-bleed: 2;',
      );
    });

    test('comic-bleed-[0.25] accepts an arbitrary multiple', async () => {
      // Arrange
      // Act
      const css = await compile('comic-bleed-[0.25]');

      // Assert
      expect(css, 'an arbitrary bleed must reach the slot unchanged').toContain(
        '--jib-comic-bleed: 0.25;',
      );
    });
  });

  describe('comic-gap-*', () => {
    test('comic-gap-4 sets gap as a multiple of the dot', async () => {
      // Arrange
      // Act
      const css = await compile('comic-gap-4');

      // Assert
      expect(css, 'gap must be a bare number so the screen zooms with comic-dot').toContain(
        '--jib-comic-gap: 4;',
      );
    });

    test('comic-gap-[1.5] accepts an arbitrary multiple', async () => {
      // Arrange
      // Act
      const css = await compile('comic-gap-[1.5]');

      // Assert
      expect(css, 'an arbitrary gap must reach the slot unchanged').toContain(
        '--jib-comic-gap: 1.5;',
      );
    });

    test.each([0, 0.5, 1, 2, 3, 6, 8, 14, 16, 32])(
      'comic-gap-%s sets the gap to that many dots',
      async (gap) => {
        // Arrange
        // Act
        const css = await compile(`comic-gap-${gap}`);

        // Assert
        expect(css, `comic-gap-${gap} must write the bare number ${gap}`).toContain(
          `--jib-comic-gap: ${gap};`,
        );
      },
    );

    test.each(['0', '0.25', '0.5', '2.75', '10.5', '12'])(
      'comic-gap-[%s] reaches the slot unchanged',
      async (gap) => {
        // Arrange
        // Act
        const css = await compile(`comic-gap-[${gap}]`);

        // Assert
        expect(css, `comic-gap-[${gap}] must write ${gap} itself`).toContain(
          `--jib-comic-gap: ${gap};`,
        );
      },
    );

    test('comic-gap-(--my-gap) reads the gap from a custom property', async () => {
      // Arrange
      // Act
      const css = await compile('comic-gap-(--my-gap)');

      // Assert
      expect(css, 'the slot must point at --my-gap').toContain('--jib-comic-gap: var(--my-gap);');
    });

    test('comic-gap-foo is not a utility', async () => {
      // Arrange
      // Act
      const css = await compile('comic-gap-foo');

      // Assert
      expect(css, 'a bare word is not a number of dots').not.toContain('.comic-gap-foo');
    });

    test('hover:comic-gap-4 writes the gap under the variant', async () => {
      // Arrange
      // Act
      const css = await compile('hover:comic-gap-4');

      // Assert
      expect(css, 'the hover gap must sit inside the :hover rule').toMatch(
        /&:hover \{[^}]*--jib-comic-gap: 4;/,
      );
    });

    test('the gap slot registers as the number 2 that does not inherit', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const declaration = registration(css, '--jib-comic-gap');

      // Assert
      expect(declaration, 'the gap slot must be registered').toBeDefined();
      expect(declaration, 'an unregistered gap cannot be transitioned').toContain(
        'syntax: "<number>"',
      );
      expect(declaration, 'a comic with no comic-gap-* class leaves two dots of paper').toContain(
        'initial-value: 2',
      );
      expect(declaration, "a nested comic must not take its ancestor's gap").toContain(
        'inherits: false',
      );
    });

    test('bg-comic-red-500 sizes the cell from the offset dot', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');

      // Assert
      expect(
        css,
        'the cell must grow from the same dot the bands are cut from, or a full dot outgrows its cell',
      ).toContain(
        '--jib-comic-cell: calc(var(--jib-comic-dot-size) * (2 + var(--jib-comic-gap)));',
      );
    });
  });

  describe('comic-dot-* with comic-gap-*', () => {
    const COMBINATIONS = [
      ['comic-dot-0', '--jib-comic-dot: calc(var(--spacing) * 0);', 'comic-gap-0', 0],
      ['comic-dot-[0.5px]', '--jib-comic-dot: 0.5px;', 'comic-gap-1', 1],
      ['comic-dot-[1px]', '--jib-comic-dot: 1px;', 'comic-gap-6', 6],
      ['comic-dot-[1.5px]', '--jib-comic-dot: 1.5px;', 'comic-gap-[0.5]', 0.5],
      ['comic-dot-[2px]', '--jib-comic-dot: 2px;', 'comic-gap-14', 14],
      ['comic-dot-1', '--jib-comic-dot: calc(var(--spacing) * 1);', 'comic-gap-[10.5]', 10.5],
      ['comic-dot-[3px]', '--jib-comic-dot: 3px;', 'comic-gap-16', 16],
    ] as const;

    test.each(COMBINATIONS)('%s beside %s writes both slots', async (dot, dotSlot, gap, dots) => {
      // Arrange
      // Act
      const css = await compile(`bg-comic-blue-500 ${dot} ${gap}`);

      // Assert
      expect(css, `${dot} must still set the dot when ${gap} is on the element`).toContain(dotSlot);
      expect(css, `${gap} must still set the gap when ${dot} is on the element`).toContain(
        `--jib-comic-gap: ${dots};`,
      );
    });

    test.each(COMBINATIONS)(
      '%s beside %s leaves the cell to bg-comic',
      async (dot, _dotSlot, gap) => {
        // Arrange
        // Act
        const css = await compile(`bg-comic-blue-500 ${dot} ${gap}`);
        const cells = [...css.matchAll(/--jib-comic-cell: ([^;]+);/g)].map((match) => match[1]);
        const sizes = [...css.matchAll(/--jib-comic-dot-size: ([^;]+);/g)].map((match) => match[1]);

        // Assert
        expect(
          cells,
          `${dot} and ${gap} are inputs: a second cell size would not follow a later change to either`,
        ).toEqual(['calc(var(--jib-comic-dot-size) * (2 + var(--jib-comic-gap)))']);
        expect(
          sizes.length,
          `${dot} and ${gap} must not write the drawn dot, which carries the offset and the minimum`,
        ).toBe(1);
      },
    );
  });

  describe('small-dot rendering', () => {
    test('bg-comic-red-500 draws its dot a fraction of a pixel above comic-dot', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const offset = /--jib-comic-dot-size: max\(var\(--jib-comic-dot\) \+ (\d+)px \/ (\d+), /.exec(
        css,
      );

      // Assert
      expect(
        offset,
        'the drawn dot must be comic-dot plus a pixel fraction: at a whole 1px dot every dot of an ink rounds alike and the hue shifts',
      ).not.toBeNull();
      expect(
        (Number(offset?.[1]) / Number(offset?.[2])) % 1,
        'a whole-pixel offset leaves a whole-pixel dot on the pixel grid',
      ).toBeGreaterThan(0);
    });

    test('bg-comic-red-500 holds the drawn dot at or above the drawn 1px dot', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const size = /--jib-comic-dot-size: ([^;]+);/.exec(css)?.[1] ?? '';
      const drawn = /^max\((var\(--jib-comic-dot\) \+ [^,]+), (.+)\)$/.exec(size);

      // Assert
      expect(
        drawn,
        `the drawn dot "${size}" must be the larger of the offset comic-dot and a minimum`,
      ).not.toBeNull();
      expect(
        drawn?.[2],
        'the minimum must be the drawn size of a 1px comic-dot, the smallest dot the hue tests cover',
      ).toBe(
        `(${drawn?.[1].replace('var(--jib-comic-dot)', '1px')}) * var(--jib-comic-dot-minimum-scale)`,
      );
    });

    test('bg-comic-red-500 rescales the minimum dot by resolution, never comic-dot', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const size = /--jib-comic-dot-size: max\(([^,]+), ([^;]+)\);/.exec(css);

      // Assert
      expect(size?.[2], 'the minimum must carry the resolution scale').toContain(
        'var(--jib-comic-dot-minimum-scale)',
      );
      expect(
        size?.[1],
        'a scale on comic-dot itself enlarges every dot below 2×, which over-sizes the dots that were already large enough',
      ).not.toContain('scale');
    });

    test('bg-comic-red-500 raises the minimum dot below 2× and nowhere else', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const scales = [...css.matchAll(/--jib-comic-dot-minimum-scale: ([\d.]+);/g)].map((match) =>
        Number(match[1]),
      );
      const below =
        /@media \(resolution < 2x\) \{\s*--jib-comic-dot-minimum-scale: ([\d.]+);\s*\}/.exec(css);

      // Assert
      expect(scales[0], 'at 2× and above the minimum is the drawn 1px dot').toBe(1);
      expect(
        Number(below?.[1]),
        'below 2× the drawn 1px dot spans too few device pixels to hold its hue, so the minimum must be larger',
      ).toBeGreaterThan(1);
      expect(
        Number(below?.[1]),
        'a minimum of twice the size or more draws small dots larger than a screen below 2× needs',
      ).toBeLessThan(2);
      expect(scales.length, 'no other rule may rescale the minimum').toBe(2);
    });

    test('bg-comic-red-500 leaves comic-dot itself untouched', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500 comic-dot-[3px]');

      // Assert
      expect(
        css,
        'comic-dot-* writes this slot, and the offset belongs to the drawn size, not to the value the class set',
      ).toContain('--jib-comic-dot: 3px;');
    });

    test('bg-comic-red-500 puts no pixel floor under a band', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const stops = [...css.matchAll(/--jib-comic-stop-[\w-]+: ([^;]+);/g)].map(
        (match) => match[1],
      );

      // Assert
      expect(
        stops.length,
        'the band stops must be emitted for this check to mean anything',
      ).toBeGreaterThan(0);
      for (const stop of stops) {
        expect(
          stop,
          'a floor draws every small ink at the floor radius, so a trace ink prints as large as the main one',
        ).not.toMatch(/\bmax\(|\bclamp\(/);
      }
    });

    test('bg-comic-red-500 cuts the dot into more than three bands', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const bands = Number(/--jib-comic-step: calc\([^;]*\/ (\d+)\);/.exec(css)?.[1]);

      // Assert
      expect(
        bands,
        'thirds round the cyan and magenta of blue-200 to one dot size, which turns it purple',
      ).toBeGreaterThan(3);
    });

    test('bg-comic-red-500 gives every ink one alpha per band and one beyond the dot', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const bands = Number(/--jib-comic-step: calc\([^;]*\/ (\d+)\);/.exec(css)?.[1]);
      const image = /--jib-background-image: ([^;]+);/.exec(css)?.[1] ?? '';

      // Assert
      for (const ink of ['cyan', 'magenta', 'yellow', 'black']) {
        const screen = image
          .split('radial-gradient(')
          .find((gradient) => gradient.includes(`var(--jib-comic-${ink}-reach)`));
        expect(screen, `the ${ink} screen must be one of the gradient layers`).toBeDefined();
        for (let band = 0; band <= bands; band++) {
          expect(
            screen?.split(`var(--jib-comic-alpha-${band}))`).length,
            `the ${ink} screen must paint band ${band} of ${bands} exactly once, or its dot stops short of its coverage`,
          ).toBe(2);
        }
      }
      expect(css, 'an alpha past the last band has no stop to paint').not.toContain(
        `--jib-comic-alpha-${bands + 1}:`,
      );
    });

    test('bg-comic-red-500 scales every band threshold by the band count', async () => {
      // Arrange
      // Act
      const css = await compile('bg-comic-red-500');
      const bands = Number(/--jib-comic-step: calc\([^;]*\/ (\d+)\);/.exec(css)?.[1]);
      const alphas = [...css.matchAll(/--jib-comic-alpha-\d+: ([^;]+);/g)].map((match) => match[1]);

      // Assert
      expect(alphas.length, 'one alpha per band and one beyond the dot').toBe(bands + 1);
      for (const alpha of alphas) {
        expect(
          alpha,
          'a threshold in other units than the stops lights the wrong band for the coverage',
        ).toContain(`(g * ${bands})`);
      }
    });
  });

  describe('comic-paper-*', () => {
    test.each([
      ['comic-paper-amber-100', 'var(--color-amber-100)'],
      ['comic-paper-transparent', 'transparent'],
      ['comic-paper-[#f4ead0]', '#f4ead0'],
      ['comic-paper-[oklch(0.95_0.03_90)]', 'oklch(0.95 0.03 90)'],
      ['comic-paper-(color:--brand)', 'var(--brand)'],
    ])('%s sets the paper slot', async (utility, value) => {
      // Arrange
      // Act
      const css = await compile(utility);

      // Assert
      expect(css, `${utility} must write ${value} into the paper slot`).toContain(
        `--jib-comic-paper-color: ${value};`,
      );
    });

    test.each([
      ['comic-paper-amber-100/50', 'calc(50 * 1%)'],
      ['comic-paper-amber-100/[30%]', '30%'],
      ['comic-paper-amber-100/[0.5]', 'calc(0.5 * 100%)'],
    ])('%s fades the paper by its alpha modifier', async (utility, alpha) => {
      // Arrange
      // Act
      const css = await compile(utility);

      // Assert
      expect(css, `${utility} must mix the paper toward transparent by ${alpha}`).toContain(
        `--jib-comic-paper-color: color-mix(in oklab, var(--color-amber-100) ${alpha}, transparent);`,
      );
    });
  });
});
