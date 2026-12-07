// Browser checks for the revised (Claude) exploration. Run with the Vite dev server up:
//   node docs/uncommon-form-claude/verify.mjs   (UF_PREVIEW_URL overrides the base URL)
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const base = process.env.UF_PREVIEW_URL || 'http://127.0.0.1:5173';
const output = new URL('./evidence/', import.meta.url);
await mkdir(output, { recursive: true });
const shot = name => fileURLToPath(new URL(name, output));
const browser = await chromium.launch();
const results = [];
const errors = [];

// Each direction has its own interaction model, so each gets its own check.
const interactions = {
  async raw(page, width) {
    if (width <= 760) {
      const toggle = page.getByRole('button', { name: 'Index' });
      await toggle.focus();
      await page.keyboard.press('Enter');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
      assert.ok(await page.getByRole('navigation', { name: 'Brand' }).getByRole('link', { name: /Lookbook/ }).isVisible());
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('button', { name: 'Index' }).getAttribute('aria-expanded'), 'false');
      assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Index');
    }
    const strip = page.locator('#rf-strip');
    await strip.scrollIntoViewIfNeeded();
    const before = await strip.evaluate(el => el.scrollLeft);
    await page.getByRole('button', { name: 'Next frames' }).click();
    await page.waitForFunction(b => document.querySelector('#rf-strip').scrollLeft > b, before);
    const legend = page.getByRole('group', { name: 'Garment details' }).getByRole('button');
    await legend.nth(1).focus();
    await page.keyboard.press('Enter');
    assert.equal(await legend.nth(1).getAttribute('aria-pressed'), 'true');
    assert.equal(await legend.nth(0).getAttribute('aria-pressed'), 'false');
    assert.match(await page.locator('.rf-annotation').textContent(), /Sculpted sleeve/);
    return legend.nth(1);
  },
  async sculpture(page) {
    const thumbs = page.getByRole('group', { name: 'Lookbook works' }).getByRole('button');
    await thumbs.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await thumbs.nth(1).getAttribute('aria-pressed'), 'true');
    assert.ok(await page.getByRole('heading', { name: 'A different angle' }).isVisible());
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await thumbs.nth(2).getAttribute('aria-pressed'), 'true');
    const focused = thumbs.nth(2);
    const seam = page.getByRole('button', { name: 'Shifted seam' });
    await seam.focus();
    await page.keyboard.press('Enter');
    assert.equal(await seam.getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Enter');
    assert.equal(await seam.getAttribute('aria-expanded'), 'false');
    return focused;
  },
  async chaos(page) {
    const marks = page.getByRole('group', { name: 'Lookbook frames' }).getByRole('button');
    await marks.nth(1).focus();
    await page.keyboard.press('Enter');
    assert.equal(await marks.nth(1).getAttribute('aria-pressed'), 'true');
    assert.match(await page.locator('.bc-loupe figcaption').textContent(), /A different angle/);
    await marks.nth(2).click();
    assert.match(await page.locator('.bc-loupe figcaption').textContent(), /Closer to the cloth/);
    const tab = page.getByRole('tab', { name: 'Sculpted sleeve' });
    await page.getByRole('tab', { name: 'Shifted seam' }).click();
    await page.keyboard.press('ArrowRight');
    assert.equal(await tab.getAttribute('aria-selected'), 'true');
    assert.ok(await page.getByText(/folded sleeve that plays with shadow/).isVisible());
    return marks.nth(1);
  },
};

try {
  const page = await browser.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const concept of ['raw', 'sculpture', 'chaos']) {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${base}/exploration-claude.html?concept=${concept}`);
      for (const id of ['collection', 'lookbook', 'garment', 'manifesto']) await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      // Lazy images inside the horizontal strip load only when scrolled into view, so check eager and vertically reached images.
      await page.waitForFunction(() => [...document.images].filter(i => i.loading !== 'lazy' || i.getBoundingClientRect().left < innerWidth).every(i => i.complete && i.naturalWidth > 0));
      const geometry = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        outside: [...document.querySelectorAll('main h1, main h2, header a, main button, footer a')].filter(el => {
          if (el.closest('[aria-hidden="true"], #rf-strip, nav[data-open="false"]')) return false;
          const r = el.getBoundingClientRect();
          return r.width && (r.left < -1 || r.right > innerWidth + 1);
        }).map(el => el.textContent),
      }));
      assert.ok(geometry.document <= width + 1, `${concept} ${width}: horizontal overflow ${geometry.document}`);
      assert.deepEqual(geometry.outside, [], `${concept} ${width}: content outside viewport`);

      const control = await interactions[concept](page, width);
      await control.focus();
      const focus = await control.evaluate(el => { const s = getComputedStyle(el); return { w: parseFloat(s.outlineWidth), style: s.outlineStyle }; });
      assert.ok(focus.w >= 2 && focus.style !== 'none', `${concept} ${width}: visible focus`);

      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })));
      assert.deepEqual(violations, [], `${concept} ${width}: axe violations`);

      // Transitions are disabled under reduced motion.
      const durations = await page.evaluate(() => [...document.querySelectorAll('main *')].map(el => getComputedStyle(el).transitionDuration).filter(d => d.split(',').some(x => parseFloat(x) > 0)).length);
      assert.equal(durations, 0, `${concept} ${width}: transitions under reduced motion`);

      if (width > 760 || concept !== 'raw') {
        await page.getByRole('navigation', { name: 'Brand' }).getByRole('link', { name: /Manifesto/ }).click();
        assert.equal(new URL(page.url()).hash, '#manifesto');
      }
      if ([375, 1440].includes(width)) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: shot(`${concept}-${width}.png`), fullPage: true });
        await page.screenshot({ path: shot(`${concept}-${width}-hero.png`) });
      }
      results.push({ concept, width, overflow: 'passed', images: 'loaded', interaction: 'passed', focus: 'visible', axe: 'passed', reducedMotion: 'passed', anchors: width > 760 || concept !== 'raw' ? 'passed' : 'menu checked' });
    }
  }
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${base}/exploration-claude.html`);
    assert.equal(await page.locator('.rv-card').count(), 3);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.screenshot({ path: shot(`index-${width}.png`), fullPage: true });
  }
  // The original Codex prototypes must still load untouched.
  for (const concept of ['raw', 'sculpture', 'chaos']) {
    await page.goto(`${base}/exploration.html?concept=${concept}`);
    assert.equal(await page.locator('.uf').count(), 1, `original ${concept} renders`);
  }
  assert.deepEqual(errors, [], 'console or page errors');
  await writeFile(new URL('browser-results.json', output), `${JSON.stringify({ base, date: new Date().toISOString(), cases: results, originalPrototypes: 'load', consoleErrors: errors }, null, 2)}\n`);
  console.log(`Passed ${results.length} cases; original prototypes load; no console errors.`);
} finally {
  await browser.close();
}
