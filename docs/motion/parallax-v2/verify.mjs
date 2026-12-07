import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium, firefox, webkit } from 'playwright';

const base = process.argv[2] || 'http://127.0.0.1:4174';
const output = new URL('./evidence/', import.meta.url);
await mkdir(output, { recursive: true });
const baseline = JSON.parse(await readFile(new URL('../baseline.json', import.meta.url)));
// The approved baseline must remain in history, including after the authorised motion commit.
execFileSync('git', ['merge-base', '--is-ancestor', baseline.commit, 'HEAD']);
for (const [path, hash] of Object.entries(baseline.files)) {
  assert.equal(createHash('sha256').update(await readFile(new URL(`../../../${path}`, import.meta.url))).digest('hex'), hash, path);
}
const approved = JSON.parse(await readFile(new URL('./approved-motion.json', import.meta.url)));
const css = await readFile(new URL('../../../src/website/raw-form-v2/raw-form-v2.css', import.meta.url), 'utf8');
for (const rule of approved.rules) assert.ok(css.includes(rule), 'Approved hero/type/hover rule preserved');
const result = { date: new Date().toISOString(), base, baseline: baseline.commit, preserved: Object.keys(baseline.files).length, browsers: [], cases: [], errors: [] };
const readMotion = page => page.evaluate(() => {
  const figure = document.querySelector('.v2-manifesto > figure');
  return { offset: document.querySelector('#v2-manifesto').style.getPropertyValue('--v2-parallax-y'), transform: getComputedStyle(figure).transform };
});

async function verifyTravel(page, width, browser) {
  const results = [];
  for (const [selector, range, lower, upper] of [['#v2-details', 100, -24, 76], ['#v2-manifesto', 80, -40, 40], ['.v2-cinema', 60, -30, 30]]) {
    const samples = [];
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (const position of [-.5, .5]) {
      const wanted = await page.locator(selector).evaluate((el, position) => {
        const frame = el.querySelector('figure');
        const r = frame.getBoundingClientRect();
        const previous = parseFloat(el.style.getPropertyValue('--v2-parallax-y')) || 0;
        const center = scrollY + r.top - previous + r.height / 2;
        const top = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, center - innerHeight / 2 + position * innerHeight * .7));
        scrollTo({ top, behavior: 'instant' });
        return top;
      }, position);
      await page.waitForFunction(({ selector, wanted }) => {
        const el = document.querySelector(selector);
        if (!el.style.getPropertyValue('--v2-parallax-y')) return false;
        const frame = el.querySelector('figure').getBoundingClientRect();
        const current = parseFloat(el.style.getPropertyValue('--v2-parallax-y'));
        const p = Math.max(-.5, Math.min(.5, (innerHeight / 2 - (frame.top - current + frame.height / 2)) / (innerHeight * .7)));
        return Math.abs(scrollY - wanted) < 1 && Math.abs(current - (p * Number(el.dataset.parallax) + Number(el.dataset.parallaxOrigin || 0))) < .02;
      }, { selector, wanted });
      const sample = await page.locator(selector).evaluate(el => {
        const figure = el.querySelector('figure');
        const image = figure.querySelector('img');
        const frame = figure.getBoundingClientRect(), photo = image.getBoundingClientRect();
        const matrix = new DOMMatrixReadOnly(getComputedStyle(figure).transform);
        let gap;
        if (el.id === 'v2-details') gap = frame.top - el.querySelector('[role="tablist"]').getBoundingClientRect().bottom;
        else if (el.id === 'v2-manifesto') gap = el.querySelector('.v2-manifesto-copy').getBoundingClientRect().top - frame.bottom;
        else gap = el.closest('.v2-lookbook').querySelector('.v2-filmstrip').getBoundingClientRect().top - frame.bottom;
        return { offset: parseFloat(el.style.getPropertyValue('--v2-parallax-y')), gap, scale: matrix.a, photoFillsFrame: Math.abs(photo.top - frame.top) < .1 && Math.abs(photo.bottom - frame.bottom) < .1 && Math.abs(photo.width - frame.width) < .1, scroll: scrollY, frameTop: frame.top, layoutHeight: document.documentElement.scrollHeight };
      });
      assert.ok(sample.offset >= lower - .02 && sample.offset <= upper + .02, selector + ' bounds');
      assert.ok(sample.gap >= -.5, `${browser} ${width} ${selector}: adjacent content overlap ${sample.gap}`);
      assert.equal(sample.scale, 1, 'No parallax image scale/crop');
      assert.ok(sample.photoFillsFrame, 'No exposed image-frame edge');
      assert.equal(sample.layoutHeight, height, 'No document layout shift');
      samples.push(sample);
      if (width === 1440 && browser === 'chromium') await page.screenshot({ path: fileURLToPath(new URL(`${browser}-${selector.replace(/[^a-z0-9]/gi, '')}-${position < 0 ? 'start' : 'end'}.png`, output)) });
    }
    const measuredTravel = Math.abs(samples[1].offset - samples[0].offset);
    assert.ok(measuredTravel >= range * (width >= 1024 ? .98 : .7), `Noticeable ${selector} travel: ${measuredTravel}`);
    const scrollDelta = samples[1].scroll - samples[0].scroll;
    const imageDelta = samples[1].frameTop - samples[0].frameTop;
    assert.ok(Math.abs(imageDelta + scrollDelta) >= measuredTravel - 1, 'Image speed differs from page scroll');
    results.push({ selector, requestedTravel: range, measuredTravel, bounds: [lower, upper], minimumGap: Math.min(...samples.map(s => s.gap)), noCrop: true, layoutStable: true });
  }
  return results;
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch();
  try {
    for (const width of [320, 375, 768, 1024, 1440]) {
      console.log(`Motion ${name} ${width}`);
      const context = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: width < 768, reducedMotion: 'no-preference' });
      const page = await context.newPage();
      page.on('pageerror', error => result.errors.push(`${name} ${width}: ${error.message}`));
      page.on('console', message => { if (message.type() === 'error') result.errors.push(`${name} ${width}: ${message.text()}`); });
      await page.goto(base); await page.evaluate(() => document.fonts.ready);
      const config = await page.evaluate(() => {
        const image = getComputedStyle(document.querySelector('.v2-hero-photo img'));
        const lines = [...document.querySelectorAll('.v2-title-line')].map(el => {
          const s = getComputedStyle(el); return { name: s.animationName, delay: s.animationDelay, duration: s.animationDuration };
        });
        return { name: image.animationName, duration: image.animationDuration, lines, parallax: matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches, hover: matchMedia('(hover: hover) and (pointer: fine)').matches };
      });
      assert.equal(config.name, 'v2-hero-enter'); assert.equal(config.duration, '0.9s');
      assert.deepEqual(config.lines.map(line => line.delay), ['0.08s', '0.18s']);
      assert.ok(config.lines.every(line => line.name === 'v2-type-enter' && parseFloat(line.duration) < 1));
      assert.equal(await page.locator('.v2-hero').getByRole('heading', { level: 1, name: /RAW.*FORM/ }).count(), 1);

      // Replay and sample real CSS animations with the native animation API, without a loading gate.
      const initial = await page.evaluate(() => {
        const elements = [...document.querySelectorAll('.v2-hero-photo img,.v2-title-line')];
        elements.forEach(el => el.style.animation = 'none');
        void document.body.offsetWidth;
        elements.forEach(el => el.style.removeProperty('animation'));
        const animations = elements.flatMap(el => el.getAnimations());
        animations.forEach(animation => { animation.pause(); animation.currentTime = 0; });
        return elements.map(el => ({ opacity: parseFloat(getComputedStyle(el).opacity), visibility: getComputedStyle(el).visibility }));
      });
      assert.ok(initial.every(item => item.opacity >= .85 && item.visibility === 'visible'));
      if (width <= 700) {
        const menu = page.getByRole('button', { name: 'Menu' });
        await menu.focus(); await page.keyboard.press('Enter');
        assert.equal(await menu.getAttribute('aria-expanded'), 'true', 'Menu works during entrance');
        await page.keyboard.press('Escape');
        assert.ok(await menu.evaluate(el => el === document.activeElement));
      } else {
        await page.getByRole('navigation', { name: 'Brand navigation' }).getByRole('link', { name: 'Collection' }).click();
        await page.waitForFunction(() => document.activeElement?.id === 'v2-collection');
      }
      await page.mouse.move(0, 0);
      await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); document.querySelectorAll('.v2-hero-photo img,.v2-title-line').forEach(el => el.getAnimations().forEach(a => a.currentTime = 250)); });
      if (name === 'chromium' && [375, 1440].includes(width)) await page.screenshot({ path: fileURLToPath(new URL(`${name}-${width}-entrance.png`, output)) });
      await page.evaluate(() => Promise.all([...document.querySelectorAll('.v2-hero-photo img,.v2-title-line')].flatMap(el => el.getAnimations()).map(a => { a.play(); return a.finished; })));
      assert.equal(await page.locator('.v2-hero-photo img').evaluate(el => getComputedStyle(el).transform), 'none');
      if (name === 'chromium' && [375, 1440].includes(width)) await page.screenshot({ path: fileURLToPath(new URL(`${name}-${width}-settled.png`, output)) });

      const manifesto = page.locator('#v2-manifesto');
      await manifesto.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      if (config.parallax) {
        await page.waitForFunction(() => document.querySelector('#v2-manifesto').style.getPropertyValue('--v2-parallax-y') !== '');
        const before = await readMotion(page);
        const scroll = await page.evaluate(() => { const before = scrollY; scrollBy(0, -120); return { before, after: scrollY }; });
        assert.equal(scroll.before - scroll.after, 120, 'Native scroll remains unmodified');
        await page.waitForFunction(before => document.querySelector('#v2-manifesto').style.getPropertyValue('--v2-parallax-y') !== before, before.offset);
        const after = await readMotion(page);
        assert.ok(Math.abs(parseFloat(after.offset)) <= 40 && after.transform !== 'none');
        const details = page.locator('#v2-details'); await details.scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.querySelector('#v2-details').style.getPropertyValue('--v2-parallax-y') !== '');
        await page.getByRole('tab', { name: 'Collar', exact: true }).click();
        assert.notEqual(await page.locator('.v2-detail-panel > figure').evaluate(el => getComputedStyle(el).transform), 'none');
        await page.getByRole('tab', { name: 'Fabric', exact: true }).click();
      } else assert.deepEqual(await readMotion(page), { offset: '', transform: 'none' });

      const travel = config.parallax ? await verifyTravel(page, width, name) : [];
      const study = page.locator('.v2-study').first();
      const image = study.locator('img'); await study.hover();
      if (config.hover) {
        await page.waitForFunction(() => new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.v2-study img')).transform).a > 1.024);
        const scale = await image.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).a);
        assert.ok(scale <= 1.0251);
        await page.mouse.move(0, 0);
        await page.waitForFunction(() => new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.v2-study img')).transform).a < 1.0001);
      } else assert.equal(await image.evaluate(el => getComputedStyle(el).transform), 'none');

      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() => [...document.querySelectorAll('[data-parallax]')].every(el => !el.style.getPropertyValue('--v2-parallax-y')));
      await study.hover();
      assert.equal(await image.evaluate(el => getComputedStyle(el).transform), 'none');
      const disabled = await page.evaluate(() => [...document.querySelectorAll('.rfv2 *')].every(el => { const s = getComputedStyle(el); return s.animationName === 'none' && s.transitionDuration.split(',').every(v => parseFloat(v) === 0); }));
      assert.ok(disabled); assert.deepEqual(await readMotion(page), { offset: '', transform: 'none' });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await manifesto.scrollIntoViewIfNeeded();
      if (config.parallax) {
        await page.waitForFunction(() => document.querySelector('#v2-manifesto').style.getPropertyValue('--v2-parallax-y') !== '');
        await page.setViewportSize({ width: 375, height: 900 });
        await page.waitForFunction(() => [...document.querySelectorAll('[data-parallax]')].every(el => !el.style.getPropertyValue('--v2-parallax-y')));
      }
      await page.goto(base + '/raw-form-v2.html');
      assert.equal(await page.locator('.rfv2').getAttribute('data-motion'), null, 'Exploration remains static');
      result.cases.push({ name, width, travel, entrance: 'visible, staggered, <1s; controls accessible', parallax: config.parallax ? 'bounded, native scroll, tab replacement and live preference/resize verified' : 'disabled on mobile/touch', hover: config.hover ? '1.025 max, reversible' : 'disabled on touch', reducedMotion: 'all effects disabled and offsets removed', overflow: 'passed', exploration: 'static' });
      await context.close();
    }
    result.browsers.push({ name, version: browser.version() });
  } finally { await browser.close(); }
}
assert.deepEqual(result.errors, []);
await writeFile(new URL('./motion-results.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
console.log(`Passed ${result.cases.length} motion cases; preserved ${result.preserved} files at ${baseline.commit}.`);
