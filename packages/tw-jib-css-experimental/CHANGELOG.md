# Changelog

## [3.0.1](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v3.0.0...tw-jib-css-experimental-v3.0.1) (2026-12-07)


### Miscellaneous Chores

* **tw-jib-css-experimental:** Synchronize tw-jib-css versions

## [3.0.0](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.4.0...tw-jib-css-experimental-v3.0.0) (2026-11-26)


### Miscellaneous Chores

* **tw-jib-css-experimental:** Synchronize tw-jib-css versions

## [2.4.0](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.3.0...tw-jib-css-experimental-v2.4.0) (2026-11-13)


### Miscellaneous Chores

* **tw-jib-css-experimental:** Synchronize tw-jib-css versions

## [2.3.0](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.2.0...tw-jib-css-experimental-v2.3.0) (2026-11-10)


### Features

* **automatic-contrast:** add text-contrast-max on contrast-color() ([3d2567b](https://github.com/simonm-c/tw-jib-css/commit/3d2567b26dd2c60a9057a88bfe3945ed24216b0d))


### Bug Fixes

* **automatic-contrast:** read theme ratios in the `[@function](https://github.com/function)` override ([82de08b](https://github.com/simonm-c/tw-jib-css/commit/82de08b6f30d8b792201004c68696c3496054abf))

## [2.2.0](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.1.0...tw-jib-css-experimental-v2.2.0) (2026-10-30)


### Code Refactoring

* **automatic-contrast:** factor the target and lift formulas ([220c3ec](https://github.com/simonm-c/tw-jib-css/commit/220c3ec3501a40911ebcaac5226bc0e764f39b56))

## [2.1.0](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.0.3...tw-jib-css-experimental-v2.1.0) (2026-10-07)


### Miscellaneous Chores

* **tw-jib-css-experimental:** Synchronize tw-jib-css versions

## [2.0.3](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.0.2...tw-jib-css-experimental-v2.0.3) (2026-09-24)


### Miscellaneous Chores

* **tw-jib-css-experimental:** Synchronize tw-jib-css versions

## [2.0.2](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v2.0.1...tw-jib-css-experimental-v2.0.2) (2026-09-20)


### Miscellaneous Chores

* **tw-jib-css-experimental:** Synchronize tw-jib-css versions

## [2.0.1](https://github.com/simonm-c/tw-jib-css/compare/tw-jib-css-experimental-v1.0.0...tw-jib-css-experimental-v2.0.1) (2026-09-17)


### ⚠ BREAKING CHANGES

* **css:** every `--tw-jib--*` custom property and `@function` is now `--jib-*`, with internal double separators collapsed to one: `--tw-jib--fill-hue--amount` is `--jib-fill-hue-amount`, `--tw-jib--contrast--shade` is `--jib-contrast-shade`. Tailwind's own `--tw-bg-image` and `--tw-gradient-*` are unchanged. A consumer `@theme` key in the `--jib-contrast-ratio-*` namespace must be renamed by hand and fails silently otherwise: `text-contrast-<level>` stops existing rather than erroring.

### Features

* **core:** accept every Tailwind spelling of a custom-property value ([1e13d1e](https://github.com/simonm-c/tw-jib-css/commit/1e13d1ec0e1aa903479771065d775dae56d258e5))
* **css:** rename variables to `--jib-*` and add directional aliases ([9fda1ca](https://github.com/simonm-c/tw-jib-css/commit/9fda1ca65c03cb444e748f48675d0bc59cad17af))


### Code Refactoring

* **css:** move `@function` call sites into the experimental package ([0f7a753](https://github.com/simonm-c/tw-jib-css/commit/0f7a7533ea04c161bf4d956fe2d185f691b988f6))
* **css:** move `@function` call sites into the experimental package ([90a3038](https://github.com/simonm-c/tw-jib-css/commit/90a3038510f09eefd4df31b80f1206908cd57078))
