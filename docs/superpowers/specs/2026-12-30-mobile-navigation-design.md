# Mobile Navigation Design

## Goal

Reduce the sticky navigation footprint on small screens without hiding the
language switch or adding client-side JavaScript.

## Design

- Below 640px, show a native `<details>` disclosure with a localized
  “Menu”/“Menü” summary.
- Keep the disclosure collapsed by default and sticky with the current
  navigation area.
- Keep the locale switch visible beside the disclosure, with the full
  “English”/“Deutsch” label and styling that matches the menu control.
- When expanded, show the existing six page links in two columns.
- Keep the page links visible from 640px and wider; use the footer language
  switch on desktop.
- Preserve active-page semantics, navigation labels, link destinations,
  footer switch, and hero artwork.

The browser provides keyboard operation and expanded-state semantics for
`<details>` and `<summary>`. The menu remains usable without JavaScript.

## Alternatives

- Keep all links visible on mobile: no layout change, but retains the large
  sticky footprint.
- Use a custom button and script: more control, but adds JavaScript and
  requires custom keyboard and expanded-state handling.
- Use native `<details>` on mobile and retain the current desktop grid:
  selected because it reduces the closed footprint without adding script.

## Validation

- Build the static EN/DE site.
- Check 320px, 390px, 640px, 768px, and 1280px widths in both locales.
- Confirm mobile starts collapsed, opens by keyboard and pointer, and exposes
  all links and the visible locale switch.
- Confirm desktop keeps its page-link grid without a language switch, and no
  viewport has horizontal overflow or overlapping navigation controls.
