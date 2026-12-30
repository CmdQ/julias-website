# Mobile Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the tall mobile navigation with a compact native disclosure while keeping the locale switch visible and leaving the desktop grid unchanged.

**Architecture:** Keep one navigation landmark and render a mobile-only `<details>` menu plus a desktop link grid. Both layouts use the existing localized `navItems`, active-page logic, and locale destination; no client JavaScript is added.

**Tech Stack:** Astro, Tailwind CSS v4, native HTML `<details>` and `<summary>`, Bun, Playwright browser checks.

---

### Task 1: Add the responsive disclosure menu

**Files:**
- Modify: `src/layouts/BaseLayout.astro`
- Test: Existing local Astro preview through browser tools; `package.json` has no test runner.

- [ ] **Step 1: Run a failing browser assertion**

At `http://127.0.0.1:4321/de/creative/`, run this through the browser's
Playwright tool before changing the layout:

```js
await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:4321/de/creative/');
if (await page.locator('nav details.mobile-menu').count() !== 1) {
  throw new Error('Expected one mobile disclosure');
}
```

Expected: FAIL because the current navigation has no `details.mobile-menu`.

- [ ] **Step 2: Replace the nav markup**

In `src/layouts/BaseLayout.astro`, keep the existing `navItems`, `switchHref`,
`otherLocale`, and `switchLabel` values. Replace the current `<nav>` with:

```astro
<nav
  aria-label={lang === 'en' ? 'Primary' : 'Hauptnavigation'}
  class="sticky top-0 z-40 w-full px-2 py-2 shadow-md sm:static sm:w-auto sm:p-0 sm:pt-1 sm:shadow-none"
  style="background-color: var(--color-highlight);"
>
  <div class="mobile-menu-row flex items-start gap-1.5 sm:hidden">
    <details class="mobile-menu min-w-0 flex-1">
      <summary
        class="min-h-11 rounded-xl border px-3 py-2 text-center font-bold leading-7"
        style="color: var(--color-text-dark); border-color: color-mix(in srgb, var(--color-text-dark) 20%, transparent); background-color: color-mix(in srgb, var(--color-white) 30%, transparent);"
      >
        {lang === 'en' ? 'Menu' : 'Menü'}
      </summary>
      <div class="grid grid-cols-2 gap-1.5 pt-1.5">
        {navItems.map((item) => {
          const isActive = currentPath === item.href || currentPath === item.href.replace(/\/$/, '');
          return (
            <a
              class="flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-1 py-2 text-center text-sm font-bold"
              style={isActive
                ? "color: var(--color-text-dark); border-color: var(--color-text-dark); background-color: color-mix(in srgb, var(--color-white) 70%, transparent);"
                : "color: var(--color-text-dark); border-color: color-mix(in srgb, var(--color-text-dark) 20%, transparent); background-color: color-mix(in srgb, var(--color-white) 30%, transparent);"}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </details>
    <a
      class="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-center font-bold leading-7"
      style="color: var(--color-text-dark); border-color: color-mix(in srgb, var(--color-text-dark) 20%, transparent); background-color: color-mix(in srgb, var(--color-white) 30%, transparent);"
      href={switchHref}
      lang={otherLocale}
      hreflang={otherLocale}
    >
      <span aria-hidden="true">🌐</span>
      {switchLabel}
    </a>
  </div>
  <div class="desktop-menu hidden w-full grid-cols-[1fr_1fr_auto] gap-1.5 sm:grid sm:w-auto md:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
    {navItems.map((item) => {
      const isActive = currentPath === item.href || currentPath === item.href.replace(/\/$/, '');
      return (
        <a
          class="flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-1 py-2 text-center text-sm font-bold leading-tight transition-colors md:min-h-0 md:leading-normal lg:px-3"
          style={isActive
            ? "color: var(--color-text-dark); border-color: var(--color-text-dark); background-color: color-mix(in srgb, var(--color-white) 70%, transparent);"
            : "color: var(--color-text-dark); border-color: color-mix(in srgb, var(--color-text-dark) 20%, transparent); background-color: color-mix(in srgb, var(--color-white) 30%, transparent);"}
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
        >
          {item.label}
        </a>
      );
    })}
    <a
      class="col-start-3 row-start-1 row-end-4 flex min-w-11 flex-col items-center justify-center gap-1 rounded-xl border px-1 text-sm font-bold leading-tight md:col-start-4 md:row-end-3"
      style="color: var(--color-text-dark); border-color: color-mix(in srgb, var(--color-text-dark) 20%, transparent); background-color: color-mix(in srgb, var(--color-white) 30%, transparent);"
      href={switchHref}
      lang={otherLocale}
      hreflang={otherLocale}
      aria-label={switchLabel}
    >
      <span aria-hidden="true">🌐</span>
      {otherLocale.toUpperCase()}
    </a>
  </div>
</nav>
```

The mobile menu has no `open` attribute, so it starts collapsed. Keep the
native summary marker and browser keyboard behavior. Keep the locale switch
outside the disclosure so it stays visible. At 640px and above, the desktop
grid remains visible with two link columns until 768px and three thereafter.

- [ ] **Step 3: Run the mobile and desktop browser checks**

For both locales and all five widths, run:

```js
for (const locale of ['de', 'en']) {
  for (const width of [320, 390, 640, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`http://127.0.0.1:4321/${locale}/creative/`);
    const mobile = page.locator('nav details.mobile-menu');
    const desktop = page.locator('nav .desktop-menu');
    const otherLocale = locale === 'de' ? 'en' : 'de';

    if (width < 640) {
      if (!(await mobile.isVisible()) || await desktop.isVisible()) throw new Error(`${locale}/${width}: wrong layout`);
      if (await mobile.evaluate(el => el.open)) throw new Error(`${locale}/${width}: menu did not start closed`);
      const summary = mobile.locator('summary');
      const label = locale === 'de' ? 'Menü' : 'Menu';
      if ((await summary.innerText()).trim() !== label) throw new Error(`${locale}/${width}: wrong summary`);
      if ((await summary.boundingBox()).height < 44) throw new Error(`${locale}/${width}: summary target too short`);
      const switchLink = page.locator('nav .mobile-menu-row > a');
      if (!(await switchLink.isVisible())) throw new Error(`${locale}/${width}: locale switch hidden`);
      const switchLabel = otherLocale === 'de' ? 'Deutsch' : 'English';
      if (!(await switchLink.innerText()).includes(switchLabel)) throw new Error(`${locale}/${width}: full locale label missing`);
      if (await switchLink.getAttribute('href') !== `/${otherLocale}/creative/`) throw new Error(`${locale}/${width}: wrong locale URL`);
      if (await switchLink.getAttribute('lang') !== otherLocale || await switchLink.getAttribute('hreflang') !== otherLocale) throw new Error(`${locale}/${width}: wrong locale metadata`);

      await summary.focus();
      await page.keyboard.press('Enter');
      if (!(await mobile.evaluate(el => el.open))) throw new Error(`${locale}/${width}: Enter did not open menu`);
      const links = mobile.locator('a');
      if (await links.count() !== 6) throw new Error(`${locale}/${width}: expected six page links`);
      if (await mobile.locator('a[aria-current="page"]').count() !== 1) throw new Error(`${locale}/${width}: active page missing`);
      for (const link of await links.all()) {
        const box = await link.boundingBox();
        if (!box || box.height < 44) throw new Error(`${locale}/${width}: link target too short`);
      }
      await page.keyboard.press('Enter');
      if (await mobile.evaluate(el => el.open)) throw new Error(`${locale}/${width}: Enter did not close menu`);
    } else {
      if (await mobile.isVisible() || !(await desktop.isVisible())) throw new Error(`${locale}/${width}: wrong desktop layout`);
      if (await desktop.locator('a').count() !== 7) throw new Error(`${locale}/${width}: expected six links and one locale switch`);
      if (await desktop.locator('a[aria-current="page"]').count() !== 1) throw new Error(`${locale}/${width}: active page missing`);
      const switchLink = page.locator('nav .desktop-menu > a[hreflang]');
      if (await switchLink.getAttribute('href') !== `/${otherLocale}/creative/`) throw new Error(`${locale}/${width}: wrong locale URL`);
      if (await switchLink.getAttribute('lang') !== otherLocale || await switchLink.getAttribute('hreflang') !== otherLocale) throw new Error(`${locale}/${width}: wrong locale metadata`);
    }

    const widths = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth
    }));
    if (widths.scroll > widths.client) throw new Error(`${locale}/${width}: horizontal overflow`);
    const overlaps = await page.locator('nav a:visible, nav summary:visible').evaluateAll(elements => {
      const rects = elements.map(element => element.getBoundingClientRect());
      return rects.some((first, index) => rects.slice(index + 1).some(second =>
        first.left < second.right && first.right > second.left &&
        first.top < second.bottom && first.bottom > second.top
      ));
    });
    if (overlaps) throw new Error(`${locale}/${width}: visible nav controls overlap`);
  }
}
```

Expected: no thrown errors.

- [ ] **Step 4: Build and check whitespace**

Run:

```sh
bun run build
git diff --check
```

Expected: the i18n check and static build pass for all 16 pages, with no
whitespace errors.

- [ ] **Step 5: Commit this improvement**

```sh
git add src/layouts/BaseLayout.astro
git commit -m "Add compact mobile navigation menu"
```
