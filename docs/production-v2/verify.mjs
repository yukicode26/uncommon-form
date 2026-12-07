import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';

const base = process.argv[2] || 'http://127.0.0.1:5173';
const output = new URL(process.argv[3] || './built-evidence/', import.meta.url);
await mkdir(output, { recursive: true });
const shot = name => fileURLToPath(new URL(name, output));
const require = createRequire(import.meta.url);
const result = { base, date: new Date().toISOString(), browsers: [], cases: [], preserved: 0, errors: [] };
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const baseline = JSON.parse(await readFile(new URL('./preserved-baseline.json', import.meta.url), 'utf8'));
for (const [path, value] of Object.entries(baseline)) {
  assert.equal(hash(await readFile(new URL(`../../${path}`, import.meta.url))), value, path);
  result.preserved++;
}
const inventory = JSON.parse(await readFile(new URL('../raw-form-v2/asset-inventory.json', import.meta.url), 'utf8'));
assert.equal(inventory.length, 8);
assert.equal(inventory.filter(item => !['reference', 'collage'].includes(item.role)).length, 6);
for (const source of inventory) {
  assert.equal(hash(await readFile(new URL(`../raw-form-v2/originals/${source.stem}.png`, import.meta.url))), source.sha256);
  if (source.role === 'reference') assert.equal(source.outputs.length, 0);
  for (const item of source.outputs) for (const variant of item.variants) {
    assert.ok(variant.width <= item.width && variant.height <= item.height);
    const bytes = await readFile(new URL(`../../public/fashion-assets-v2/optimized/${variant.file}`, import.meta.url));
    assert.equal(bytes.subarray(8, 12).toString(), 'WEBP');
    assert.equal(hash(bytes), variant.sha256);
  }
}

async function checkAxe(page, label) {
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } })).violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => n.target) })));
  assert.deepEqual(violations, [], `${label}: axe`);
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  if (process.argv[4] && !process.argv[4].split(',').includes(name)) continue;
  let browser;
  try { browser = await engine.launch(); }
  catch (error) { result.browsers.push({ name, status: 'unavailable', reason: error.message }); continue; }
  try {
    for (const width of [320, 375, 768, 1024, 1440]) {
      console.log(`Checking ${name} ${width}`);
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      page.on('pageerror', error => result.errors.push(`${name}: ${error.message}`));
      page.on('console', message => { if (message.type() === 'error') result.errors.push(`${name}: ${message.text()}`); });
      await page.goto(`${base}/`);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.getByRole('link', { name: /design exploration|monochrome/i }).count(), 0, 'No exploration controls on production');
      const hero = page.locator('.v2-hero-photo img');
      assert.equal(await hero.getAttribute('fetchpriority'), 'high');
      assert.equal(await hero.getAttribute('loading'), 'eager');
      await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
      assert.ok(await page.locator('.v2-skip').evaluate(el => el === document.activeElement));
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash, '#v2-collection');

      if (width <= 700) {
        const toggle = page.getByRole('button', { name: 'Menu' });
        await toggle.focus(); await page.keyboard.press('Enter');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
        await checkAxe(page, `${name} ${width} menu`);
        if (width === 375) await page.screenshot({ path: shot(`${name}-${width}-menu.png`) });
        await page.keyboard.press('Escape');
        assert.ok(await toggle.evaluate(el => el === document.activeElement));
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
        await toggle.click();
      }
      await page.getByRole('navigation', { name: 'Brand navigation' }).getByRole('link', { name: 'Collection' }).click();
      await page.waitForFunction(() => document.activeElement?.id === 'v2-collection');

      const studies = page.getByRole('group', { name: 'Collection studies' }).getByRole('button');
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press('Tab'); await studies.nth(i).focus(); await page.keyboard.press('Enter');
        assert.equal(await studies.nth(i).getAttribute('aria-pressed'), 'true');
        const focus = await studies.nth(i).evaluate(el => { const s = getComputedStyle(el); return { width: parseFloat(s.outlineWidth), style: s.outlineStyle, active: el === document.activeElement, visible: el.matches(':focus-visible'), activeTag: document.activeElement?.tagName, activeId: document.activeElement?.id }; });
        assert.ok(focus.width >= 2 && focus.style !== 'none' && focus.active, `${name} ${width}: study ${i + 1} focus ${JSON.stringify(focus)}`);
      }
      await studies.nth(2).click();
      assert.equal(await studies.nth(2).getAttribute('aria-pressed'), 'true');
      await studies.nth(0).focus(); await page.keyboard.press('Enter');
      const frames = page.getByRole('group', { name: 'Campaign frames' }).getByRole('button');
      // Scope the role query: the installed Firefox engine crashes on the page-wide region search.
      const stage = page.locator('#v2-lookbook').getByRole('region', { name: /Cinematic lookbook/ });
      await stage.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const frameHeight = await page.locator('.v2-cinema-image').evaluate(el => el.getBoundingClientRect().height);
      for (let i = 0; i < 6; i++) {
        await frames.nth(i).click();
        assert.equal(await frames.nth(i).getAttribute('aria-pressed'), 'true');
        await page.waitForFunction(() => { const img = document.querySelector('.v2-cinema-image img'); return img.complete && img.naturalWidth > 0; });
      }
      assert.equal(await page.locator('.v2-cinema-image').evaluate(el => el.getBoundingClientRect().height), frameHeight, 'Stable frame geometry');
      await page.getByRole('button', { name: 'Next lookbook frame' }).click();
      assert.equal(await frames.nth(0).getAttribute('aria-pressed'), 'true');
      await page.getByRole('button', { name: 'Previous lookbook frame' }).click();
      assert.equal(await frames.nth(5).getAttribute('aria-pressed'), 'true');
      await stage.focus();
      await page.keyboard.press('Home'); assert.equal(await frames.nth(0).getAttribute('aria-pressed'), 'true');
      await page.keyboard.press('ArrowRight'); assert.equal(await frames.nth(1).getAttribute('aria-pressed'), 'true');
      await page.keyboard.press('ArrowLeft'); assert.equal(await frames.nth(0).getAttribute('aria-pressed'), 'true');
      await page.keyboard.press('End'); assert.equal(await frames.nth(5).getAttribute('aria-pressed'), 'true');
      await page.keyboard.press('Home');

      const fabric = page.getByRole('tab', { name: 'Fabric', exact: true });
      await fabric.focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.getByRole('tab', { name: 'Collar', exact: true }).getAttribute('aria-selected'), 'true');
      await page.waitForFunction(() => { const img = document.querySelector('.v2-detail-panel img'); return img.complete && img.naturalWidth > 0; });
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.getByRole('tab', { name: 'Back', exact: true }).getAttribute('aria-selected'), 'true');
      await page.waitForFunction(() => { const img = document.querySelector('.v2-detail-panel img'); return img.complete && img.naturalWidth > 0; });
      await fabric.click();
      await page.locator('#v2-manifesto').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => [...document.images].every(img => img.complete && img.naturalWidth > 0));
      const geometry = await page.evaluate(() => ({
        width: innerWidth, document: document.documentElement.scrollWidth,
        outside: [...document.querySelectorAll('.rfv2 h1,.rfv2 h2,.rfv2 h3,.v2-header a,.rfv2 button,.v2-footer a')].filter(el => {
          if (el.closest('.v2-filmstrip,.v2-studies')) return false;
          const r = el.getBoundingClientRect(); return r.width && (r.left < -1 || r.right > innerWidth + 1);
        }).map(el => el.textContent),
        filters: [...document.images].map(img => getComputedStyle(img).filter),
        photosOnly: [...document.images].every(img => img.currentSrc.includes('/fashion-assets-v2/optimized/') && img.currentSrc.endsWith('.webp')),
        transitions: [...document.querySelectorAll('.rfv2 *')].filter(el => getComputedStyle(el).transitionDuration.split(',').some(v => parseFloat(v) > 0) || getComputedStyle(el).animationName !== 'none').length,
      }));
      assert.ok(geometry.document <= width + 1, `${name} ${width}: document overflow`);
      assert.deepEqual(geometry.outside, [], `${name} ${width}: clipped heading/control`);
      assert.ok(geometry.filters.every(filter => filter === 'none'), 'Natural photo colours retained');
      assert.ok(geometry.photosOnly, 'Only separate campaign assets/crops render');
      assert.equal(geometry.transitions, 0, 'Reduced motion');
      await checkAxe(page, `${name} ${width}`);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await studies.nth(0).hover();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const [label, id] of [['Lookbook', 'v2-lookbook'], ['Manifesto', 'v2-manifesto'], ['Studio', 'v2-studio']]) {
        if (width <= 700) await page.getByRole('button', { name: 'Menu' }).click();
        await page.getByRole('navigation', { name: 'Brand navigation' }).getByRole('link', { name: label }).click();
        await page.waitForFunction(id => document.activeElement?.id === id, id);
        assert.equal(new URL(page.url()).hash, `#${id}`);
      }
      await page.evaluate(() => scrollTo(0, 0)); await page.mouse.move(0, 0);
      if ([375, 1440].includes(width)) {
        await page.screenshot({ path: shot(`${name}-${width}.png`), fullPage: true });
        await page.screenshot({ path: shot(`${name}-${width}-hero.png`) });
      }
      result.cases.push({ browser: name, width, keyboard: 'passed', menu: 'passed', collection: 'passed', sixFrames: 'passed', detailTabs: 'passed', photos: 'natural colour; no flat mockup/collage', focus: 'passed', axe: 'passed', motion: 'passed', overflow: 'passed' });
      await page.close();
    }
    const page = await browser.newPage();
    for (const [path, selector] of [['/monochrome.html', '.rf-production'], ['/raw-form-v2.html', '.rfv2'], ['/exploration.html', '.uf-comparison'], ['/exploration-claude.html', '.rv-index'], ['/independent.html', 'main']]) {
      await page.goto(base + path); assert.equal(await page.locator(selector).count(), 1, `Retained ${path}`);
    }
    result.browsers.push({ name, version: browser.version(), status: 'passed' });
  } finally { await browser.close(); }
}
assert.deepEqual(result.errors, []);
await writeFile(new URL('browser-results.json', output), `${JSON.stringify(result, null, 2)}\n`);
assert.ok(result.cases.length >= 5);
console.log(`Passed ${result.cases.length} production viewport cases. Preserved ${result.preserved} files. ${result.browsers.map(b => `${b.name}: ${b.status}`).join(', ')}.`);
