import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://127.0.0.1:4174';
const browser = await chromium.launch();
const results = [];
try {
  for (const width of [375, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    const failures = [], external = [];
    page.on('requestfailed', request => failures.push(request.url()));
    page.on('request', request => { if (new URL(request.url()).origin !== new URL(base).origin) external.push(request.url()); });
    await page.addInitScript(() => {
      window.reviewMetrics = { shifts: [], lcp: [] };
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.reviewMetrics.shifts.push({ value: entry.value, time: entry.startTime });
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.reviewMetrics.lcp.push({ time: entry.startTime, url: entry.url, size: entry.size });
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: 200000, uploadThroughput: 93750 });
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => document.querySelector('.v2-hero-photo img').complete);
    const initial = await page.evaluate(() => ({
      metrics: window.reviewMetrics,
      loadedImages: [...document.images].filter(img => img.complete && img.naturalWidth).length,
      imageCount: document.images.length,
      resources: performance.getEntriesByType('resource').map(r => ({ path: new URL(r.name).pathname, bytes: r.transferSize, duration: Math.round(r.duration), start: Math.round(r.startTime) })),
      hero: { source: document.querySelector('.v2-hero-photo img').currentSrc, width: document.querySelector('.v2-hero-photo img').naturalWidth },
      sections: [...document.querySelectorAll('main > section')].map(el => ({ id: el.id || 'hero', top: el.getBoundingClientRect().top + scrollY, height: el.getBoundingClientRect().height })),
    }));
    for (const section of await page.locator('main > section').all()) await section.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.images].every(img => img.complete && img.naturalWidth));
    await page.waitForLoadState('networkidle');
    const final = await page.evaluate(() => ({
      shifts: window.reviewMetrics.shifts,
      sections: [...document.querySelectorAll('main > section')].map(el => ({ id: el.id || 'hero', top: el.getBoundingClientRect().top + scrollY, height: el.getBoundingClientRect().height })),
      resourceBytes: performance.getEntriesByType('resource').reduce((n, r) => n + r.transferSize, 0),
    }));
    assert.deepEqual(failures, []); assert.deepEqual(external, []);
    for (let i = 0; i < initial.sections.length; i++) {
      assert.ok(Math.abs(initial.sections[i].height - final.sections[i].height) < 1, `Image load changed section height at ${width}px`);
      assert.ok(Math.abs(initial.sections[i].top - final.sections[i].top) < 1, `Image load shifted section at ${width}px`);
    }
    // Report the largest CLS session window, rather than summing unrelated page shifts.
    let cls = 0, score = 0, first = 0, previous = -Infinity;
    for (const shift of final.shifts) {
      if (shift.time - previous > 1000 || shift.time - first > 5000) { score = 0; first = shift.time; }
      score += shift.value; cls = Math.max(cls, score); previous = shift.time;
    }
    results.push({ width, browser: browser.version(), network: '40ms latency, 1.6Mbps download, cold cache, DPR1; local lab only; no CPU throttle', lcpMs: Math.round(initial.metrics.lcp.at(-1)?.time || 0), cls, initialLoadedImages: initial.loadedImages, imageCount: initial.imageCount, initialResourceBytes: initial.resources.reduce((n, r) => n + r.bytes, 0), allScrolledResourceBytes: final.resourceBytes, hero: initial.hero, sectionGeometryStable: true, externalRequests: external, failures, resources: initial.resources });
    await context.close();
  }
} finally { await browser.close(); }
await writeFile(new URL('performance-results.json', import.meta.url), `${JSON.stringify({ date: new Date().toISOString(), base, results }, null, 2)}\n`);
console.log(JSON.stringify(results.map(({ resources, ...result }) => result), null, 2));
