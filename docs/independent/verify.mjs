// Browser checks for the independent exploration. Run with the Vite dev server up:
//   node docs/independent/verify.mjs   (UF_PREVIEW_URL overrides the base URL)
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

// Press a key first so the browser treats the following focus as keyboard focus (:focus-visible).
const visibleFocus = async locator => {
  await locator.page().keyboard.press('Shift');
  await locator.focus();
  const f = await locator.evaluate(el => { const s = getComputedStyle(el); return { w: parseFloat(s.outlineWidth), style: s.outlineStyle }; });
  assert.ok(f.w >= 2 && f.style !== 'none', `visible focus: ${await locator.evaluate(el => el.outerHTML.slice(0, 80))}`);
};

// Each concept has its own interaction language, so each has its own check.
const interactions = {
  async cut(page) {
    const chest = page.getByLabel('Chest, around the fullest part');
    const before = await page.locator('.ct-draft .ct-piece').first().getAttribute('d');
    await visibleFocus(chest);
    for (let i = 0; i < 10; i++) await page.keyboard.press('ArrowRight');
    assert.equal(await chest.inputValue(), '106');
    assert.notEqual(await page.locator('.ct-draft .ct-piece').first().getAttribute('d'), before, 'draft redraws');
    await page.getByRole('radio', { name: /June/ }).check();
    assert.match(await page.locator('.ct blockquote').textContent(), /Forty years/);
    await page.getByRole('link', { name: /Draft June’s coat/ }).click();
    assert.equal(await chest.inputValue(), '114');
    const mark = page.getByRole('button', { name: /Grainline/ });
    await visibleFocus(mark);
    await page.keyboard.press('Enter');
    assert.equal(await mark.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.ct-piece-large').getAttribute('data-mark'), 'grain');
  },
  async lamplight(page) {
    const fader = page.getByRole('slider', { name: 'Lamp' });
    await visibleFocus(fader);
    await page.keyboard.press('Home');
    assert.equal(await fader.inputValue(), '0');
    const dx = await page.locator('.lp-hero .lp-player').first().evaluate(el => el.style.getPropertyValue('--dx'));
    assert.equal(dx, '26', 'shadow offset follows the lamp');
    await page.getByRole('button', { name: 'Programme' }).click();
    const dialog = page.getByRole('dialog', { name: 'Programme' });
    await dialog.getByRole('link', { name: /Tableaux/ }).click();
    assert.equal(await dialog.count(), 0, 'programme closes on navigation');
    assert.equal(new URL(page.url()).hash, '#tableaux');
    await page.getByRole('button', { name: /Balloon/ }).click();
    assert.match(await page.locator('.lp-caption').textContent(), /Balloon/);
    await page.getByRole('button', { name: 'Next scene' }).click();
    assert.match(await page.locator('.lp-scene-bar p').textContent(), /Scene ii of v/);
    const quilt = page.getByRole('button', { name: 'Quilted wool' });
    await visibleFocus(quilt);
    await page.keyboard.press('Enter');
    assert.equal(await quilt.getAttribute('aria-pressed'), 'true');
  },
  async unclaimed(page) {
    const first = page.getByRole('tab', { name: '0412' });
    await first.click();
    await page.keyboard.press('ArrowRight');
    const second = page.getByRole('tab', { name: '0419' });
    assert.equal(await second.getAttribute('aria-selected'), 'true');
    assert.ok(await page.getByText(/Hem let down three times/).isVisible());
    const turn = page.getByRole('button', { name: 'Turn Kai’s tag' });
    await visibleFocus(turn);
    await page.keyboard.press('Enter');
    assert.equal(await turn.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.uc-tag-wrap').nth(2).locator('.uc-tag-front').evaluate(el => el.inert), true, 'hidden face is inert');
    const zoom = page.getByRole('button', { name: '×12' });
    await zoom.click();
    assert.match(await page.locator('.uc-loupe > p').textContent(), /4 mm/);
  },
};

try {
  const page = await browser.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  for (const concept of ['cut', 'lamplight', 'unclaimed']) {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`${base}/independent.html?concept=${concept}`);
      await page.waitForLoadState('networkidle');
      const geometry = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        outside: [...document.querySelectorAll('main h1, main h2, main button, main a, footer a')].filter(el => {
          if (el.closest('[aria-hidden="true"], nav, [role="tablist"], .lp-row')) return false;
          const r = el.getBoundingClientRect();
          return r.width && (r.left < -1 || r.right > innerWidth + 1);
        }).map(el => el.textContent),
      }));
      assert.ok(geometry.document <= width + 1, `${concept} ${width}: horizontal overflow ${geometry.document}`);
      assert.deepEqual(geometry.outside, [], `${concept} ${width}: content outside viewport`);

      await interactions[concept](page);

      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })));
      assert.deepEqual(violations, [], `${concept} ${width}: axe violations`);

      const moving = await page.evaluate(() => [...document.querySelectorAll('main *')].filter(el => {
        const s = getComputedStyle(el);
        return s.transitionDuration.split(',').some(x => parseFloat(x) > 0) || (s.animationName !== 'none' && parseFloat(s.animationDuration) > 0);
      }).length);
      assert.equal(moving, 0, `${concept} ${width}: motion under reduced-motion`);

      if ([375, 1440].includes(width)) {
        await page.goto(`${base}/independent.html?concept=${concept}`);
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: shot(`${concept}-${width}.png`), fullPage: true });
        await page.screenshot({ path: shot(`${concept}-${width}-hero.png`) });
      }
      results.push({ concept, width, overflow: 'passed', interaction: 'passed', focus: 'visible', axe: 'passed', reducedMotion: 'passed' });
    }
  }
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${base}/independent.html`);
    assert.equal(await page.locator('.ix-list > li').count(), 3);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(x => x.id));
    assert.deepEqual(v, [], `comparison ${width}: axe`);
    await page.screenshot({ path: shot(`compare-${width}.png`), fullPage: true });
  }
  assert.deepEqual(errors, [], 'console or page errors');
  await writeFile(new URL('browser-results.json', output), `${JSON.stringify({ base, date: new Date().toISOString(), cases: results, comparison: 'passed', consoleErrors: errors }, null, 2)}\n`);
  console.log(`Passed ${results.length} cases plus comparison page; no console errors.`);
} finally {
  await browser.close();
}
