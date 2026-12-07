import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const base = process.env.UF_PREVIEW_URL || 'http://127.0.0.1:5173';
const output = new URL('./evidence/', import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const results = [];
const errors = [];
try {
  const page = await browser.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  for (const concept of ['raw', 'sculpture', 'chaos']) {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${base}/exploration.html?concept=${concept}`);
      await page.locator('.uf-hero-photo, .uf-chaos-main').first().locator('img').waitFor();
      for (const section of ['collection', 'lookbook', 'garment', 'manifesto']) {
        await page.locator(`#${section}`).scrollIntoViewIfNeeded();
      }
      await page.waitForFunction(() => [...document.images].every(image => image.complete && image.naturalWidth > 0));
      const geometry = await page.evaluate(() => {
        const outside = [...document.querySelectorAll('.uf h1, .uf h2, .uf-header a, .uf-link, .uf-frame-button')].filter(element => {
          const rect = element.getBoundingClientRect();
          return rect.left < -1 || rect.right > innerWidth + 1;
        }).map(element => element.textContent);
        return { viewport: innerWidth, document: document.documentElement.scrollWidth, outside };
      });
      assert.ok(geometry.document <= width + 1, `${concept} ${width}: document overflow`);
      assert.deepEqual(geometry.outside, [], `${concept} ${width}: content outside viewport`);
      const frames = page.getByRole('group', { name: 'Lookbook frames' }).getByRole('button');
      await frames.nth(1).focus();
      const focus = await frames.nth(1).evaluate(element => {
        const style = getComputedStyle(element);
        return { width: Number.parseFloat(style.outlineWidth), style: style.outlineStyle };
      });
      assert.ok(focus.width >= 2 && focus.style !== 'none', `${concept} ${width}: visible focus`);
      await page.keyboard.press('Enter');
      assert.equal(await frames.nth(1).getAttribute('aria-pressed'), 'true');
      assert.equal(await frames.nth(0).getAttribute('aria-pressed'), 'false');
      assert.ok(await page.getByRole('heading', { name: 'A different angle' }).isVisible());
      await frames.nth(2).click();
      assert.ok(await page.getByRole('heading', { name: 'Closer to the cloth' }).isVisible());
      await frames.nth(0).click();
      await frames.nth(0).hover();
      assert.equal(await frames.nth(0).getAttribute('aria-pressed'), 'true');
      const fit = page.getByRole('button', { name: 'Shape & fit' });
      await fit.focus();
      await page.keyboard.press('Enter');
      assert.equal(await fit.getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Enter');
      assert.equal(await fit.getAttribute('aria-expanded'), 'false');
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })));
      assert.deepEqual(violations, [], `${concept} ${width}: accessibility violations`);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.getByRole('navigation', { name: 'Brand', exact: true }).getByRole('link', { name: 'Lookbook' }).click();
      assert.equal(new URL(page.url()).hash, '#lookbook');
      await page.getByRole('link', { name: 'Uncommon Form, back to top' }).click();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.mouse.move(0, 0);
      if ([375, 1440].includes(width)) {
        await page.screenshot({ path: fileURLToPath(new URL(`${concept}-${width}.png`, output)), fullPage: true });
        await page.screenshot({ path: fileURLToPath(new URL(`${concept}-${width}-hero.png`, output)) });
      }
      results.push({ concept, width, overflow: 'passed', images: 'loaded', keyboard: 'passed', focus: 'visible', hover: 'passed', lookbook: 'passed', disclosures: 'passed', anchors: 'passed', axe: 'passed', motion: 'reduced and no-preference' });
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${base}/exploration.html`);
  assert.equal(await page.locator('.uf-direction').count(), 3);
  await page.screenshot({ path: fileURLToPath(new URL('comparison-1440.png', output)), fullPage: true });
  await page.setViewportSize({ width: 320, height: 1000 });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  for (const direction of await page.locator('.uf-direction').all()) assert.ok(await direction.getAttribute('href'));
  assert.deepEqual(errors, []);
  await writeFile(new URL('browser-results.json', output), JSON.stringify({ base, checkedAt: new Date().toISOString(), results, consoleErrors: errors, comparison: '3 directions; desktop screenshot; 320px overflow passed' }, null, 2));
  console.log(`Passed ${results.length} concept/viewport reviews; images, keyboard, disclosures, anchors, axe and console checked.`);
} finally {
  await browser.close();
}
