import assert from 'node:assert/strict';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';

const require = createRequire(import.meta.url);
const base = process.argv[2] || process.env.UF_PREVIEW_URL || 'http://127.0.0.1:5173';
const output = new URL(process.argv[3] || process.env.UF_EVIDENCE_DIR || './evidence/', import.meta.url);
await mkdir(output, { recursive: true });
const shot = name => fileURLToPath(new URL(name, output));
const report = { base, date: new Date().toISOString(), browsers: [], cases: [], consoleErrors: [], preserved: 0 };
const baseline = JSON.parse(await readFile(new URL('./preserved-baseline.json', import.meta.url), 'utf8'));
for (const [file, hash] of Object.entries(baseline)) {
  const bytes = await readFile(new URL(`../../${file}`, import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, `Preservation: ${file}`);
  report.preserved++;
}
const approvedCSS = await readFile(new URL('../../src/website/exploration-claude/raw-form.css', import.meta.url), 'utf8');
const productionCSS = await readFile(new URL('../../src/website/production/raw-form.css', import.meta.url), 'utf8');
assert.ok(productionCSS.includes(approvedCSS.slice(approvedCSS.indexOf('.rf {')).trim()), 'Approved base layout CSS remains intact');
const photography = JSON.parse(await readFile(new URL('./photography/asset-inventory.json', import.meta.url), 'utf8'));
for (const asset of photography) {
  const original = await readFile(new URL(`./photography/originals/${asset.stem}.png`, import.meta.url));
  assert.equal(createHash('sha256').update(original).digest('hex'), asset.sha256);
  for (const variant of asset.variants) {
    assert.ok(variant.width <= asset.sourceWidth && variant.height <= asset.sourceHeight, 'No upscaling');
    const bytes = await readFile(new URL(`../../public/fashion-assets/${variant.file}`, import.meta.url));
    assert.equal(bytes.subarray(8, 12).toString(), 'WEBP');
    assert.equal(createHash('sha256').update(bytes).digest('hex'), variant.sha256);
  }
}

async function axe(page, context) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => node.target) })));
  assert.deepEqual(violations, [], `${context}: axe`);
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  if (process.env.UF_BROWSERS && !process.env.UF_BROWSERS.split(',').includes(name)) continue;
  let browser;
  try { browser = await engine.launch(); }
  catch (error) {
    report.browsers.push({ name, status: 'unavailable', reason: error.message });
    continue;
  }
  try {
    let page;
    for (const width of [320, 375, 768, 1024, 1440]) {
      if (page) await page.close();
      page = await browser.newPage({ reducedMotion: 'reduce' });
      page.on('pageerror', error => report.consoleErrors.push(`${name}: ${error.message}`));
      page.on('console', message => { if (message.type() === 'error') report.consoleErrors.push(`${name}: ${message.text()}`); });
      const label = `${name} ${width}`;
      console.log(`Checking ${label}`);
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base);
      // macOS WebKit uses Option-Tab to include links in keyboard navigation.
      await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
      assert.equal(await page.locator('.rf-skip').evaluate(el => el === document.activeElement), true, `${label}: skip is first`);
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash, '#collection');
      assert.equal(await page.locator('#collection').evaluate(el => el === document.activeElement), true);
      assert.equal(await page.locator('.rv-bar, .uf-preview-bar').count(), 0);
      const hero = page.locator('.rf-hero-photo img');
      assert.equal(await hero.getAttribute('fetchpriority'), 'high');
      assert.notEqual(await hero.getAttribute('loading'), 'lazy');
      assert.equal(await hero.getAttribute('width'), '1024');
      assert.equal(await hero.getAttribute('height'), '1536');
      assert.match(await hero.getAttribute('srcset'), /320w.*640w.*1024w/);

      if (width <= 760) {
        const toggle = page.getByRole('button', { name: 'Index' });
        await toggle.focus();
        await page.keyboard.press('Enter');
        const links = page.getByRole('navigation', { name: 'Brand' }).getByRole('link');
        assert.ok(await links.nth(0).evaluate(el => el === document.activeElement));
        assert.equal(await page.locator('main').getAttribute('inert'), '');
        await axe(page, `${label} menu`);
        if ([375].includes(width)) await page.screenshot({ path: shot(`${name}-${width}-menu.png`) });
        await links.nth(3).focus();
        await page.keyboard.press('Tab');
        assert.ok(await toggle.evaluate(el => el === document.activeElement));
        await page.keyboard.press('Shift+Tab');
        assert.ok(await links.nth(3).evaluate(el => el === document.activeElement));
        await page.keyboard.press('Escape');
        assert.ok(await toggle.evaluate(el => el === document.activeElement));
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
        await toggle.click();
        await page.getByRole('navigation', { name: 'Brand' }).getByRole('link', { name: /Lookbook/ }).click();
        await page.waitForFunction(() => document.activeElement?.id === 'lookbook');
        assert.equal(await page.evaluate(() => document.body.style.overflow), '');
      } else {
        await page.getByRole('navigation', { name: 'Brand' }).getByRole('link', { name: /Lookbook/ }).click();
        await page.waitForFunction(() => document.activeElement?.id === 'lookbook');
      }

      const strip = page.locator('#rf-strip');
      await page.getByRole('button', { name: 'Next frames' }).click();
      await page.waitForFunction(() => document.querySelector('#rf-strip').scrollLeft > 10);
      const afterNext = await strip.evaluate(el => el.scrollLeft);
      await page.getByRole('button', { name: 'Previous frames' }).click();
      await page.waitForFunction(previous => document.querySelector('#rf-strip').scrollLeft < previous - 5, afterNext);
      await strip.focus();
      await page.keyboard.press('Home');
      await page.waitForFunction(() => document.querySelector('#rf-strip').scrollLeft < 5);
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(() => document.querySelector('#rf-strip').scrollLeft > 10);
      await page.keyboard.press('End');
      await page.waitForFunction(() => { const el = document.querySelector('#rf-strip'); return el.scrollLeft >= el.scrollWidth - el.clientWidth - 5; });
      await page.waitForFunction(() => [...document.querySelectorAll('#rf-strip img')].every(i => i.complete && i.naturalWidth > 0));
      await page.keyboard.press('Home');
      await page.waitForFunction(() => document.querySelector('#rf-strip').scrollLeft < 5);

      const legends = page.getByRole('group', { name: 'Garment details' }).getByRole('button');
      for (let i = 0; i < 3; i++) {
        const pin = page.locator(`.rf-pin-${i}`);
        await page.keyboard.press('Tab');
        await pin.focus();
        await page.keyboard.press('Enter');
        assert.equal(await pin.getAttribute('aria-pressed'), 'true');
        assert.equal(await legends.nth(i).getAttribute('aria-pressed'), 'true');
        assert.match(await page.locator('#rf-description').textContent(), new RegExp(['Angled seam', 'Folded volume', 'Fabric texture'][i]));
        const geometry = await pin.evaluate(el => { const p = el.getBoundingClientRect(); const f = el.closest('figure').getBoundingClientRect(); const s = getComputedStyle(el); return { hit: p.width >= 44 && p.height >= 44, inside: p.left >= f.left && p.right <= f.right && p.top >= f.top && p.bottom <= f.bottom, focus: parseFloat(s.outlineWidth) >= 2 && s.outlineStyle !== 'none' }; });
        assert.ok(geometry.hit && geometry.inside && geometry.focus, `${label}: marker ${i + 1} geometry/focus ${JSON.stringify(geometry)}`);
      }
      await legends.nth(0).click();
      assert.equal(await page.locator('.rf-pin-0').getAttribute('aria-pressed'), 'true');
      for (const id of ['collection', 'garment', 'manifesto']) await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
      assert.ok(await page.evaluate(() => [...document.images].every(image => image.currentSrc.includes('/fashion-assets/') && image.currentSrc.endsWith('.webp'))));
      const geometry = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        outside: [...document.querySelectorAll('main h1, main h2, header a, main button, footer a')].filter(el => {
          if (el.closest('#rf-strip, nav[data-open="false"]')) return false;
          const r = el.getBoundingClientRect();
          return r.width && (r.left < -1 || r.right > innerWidth + 1);
        }).map(el => el.textContent),
        transitions: [...document.querySelectorAll('main *')].filter(el => getComputedStyle(el).transitionDuration.split(',').some(d => parseFloat(d) > 0)).length,
      }));
      assert.ok(geometry.document <= width + 1, `${label}: overflow`);
      assert.deepEqual(geometry.outside, [], `${label}: clipped controls or headings`);
      assert.equal(geometry.transitions, 0, `${label}: reduced motion`);
      await axe(page, label);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await legends.nth(1).hover();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await legends.nth(0).click();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.evaluate(() => scrollTo(0, 0));
      await page.mouse.move(0, 0);
      if ([375, 1440].includes(width)) {
        await page.screenshot({ path: shot(`${name}-${width}.png`), fullPage: true });
        await page.screenshot({ path: shot(`${name}-${width}-hero.png`) });
        await page.locator('.rf-garment-photo').screenshot({ path: shot(`${name}-${width}-markers.png`) });
      }
      report.cases.push({ browser: name, width, navigation: 'passed', focus: 'passed', filmstrip: 'passed', markers: 'passed', images: 'loaded; native dimensions; WebP srcset', axe: 'passed', overflow: 'passed', motion: 'passed' });
    }
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto(base);
    await page.getByRole('button', { name: 'Index' }).click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForFunction(() => document.querySelector('.rf-menu').getAttribute('aria-expanded') === 'false');
    assert.equal(await page.evaluate(() => document.body.style.overflow), '');
    // Force the locally hosted fallback to verify it loads without external requests.
    const fonts = await page.evaluate(async () => { await document.fonts.load('400 16px "UF Arimo"'); await document.fonts.load('700 16px "UF Arimo"'); return document.fonts.check('700 16px "UF Arimo"'); });
    assert.ok(fonts, `${name}: local font`);
    for (const path of ['/exploration.html', '/exploration-claude.html?concept=raw', '/independent.html']) {
      await page.goto(base + path);
      assert.equal(await page.locator('h1').count(), 1, `${path} retained`);
    }
    report.browsers.push({ name, version: browser.version(), status: 'passed' });
  } finally { await browser.close(); }
}
assert.deepEqual(report.consoleErrors, []);
await writeFile(new URL('browser-results.json', output), `${JSON.stringify(report, null, 2)}\n`);
assert.ok(report.cases.length >= 5, 'At least one browser must run');
console.log(`Passed ${report.cases.length} browser/viewport cases; preserved ${report.preserved} files; ${report.browsers.map(b => `${b.name}: ${b.status}`).join(', ')}.`);
