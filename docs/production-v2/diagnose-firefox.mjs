import { firefox } from 'playwright';
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const mode = process.argv[2] || 'baseline';
const browser = await firefox.launch(mode === 'no-ion' ? { firefoxUserPrefs: { 'javascript.options.ion': false } } : {});
const page = await browser.newPage({ viewport: { width: 320, height: 900 }, reducedMotion: 'reduce' });
const result = { mode, version: browser.version(), steps: [] };
page.on('crash', () => result.steps.push('PAGE CRASH'));
try {
  await page.goto('http://127.0.0.1:4174/raw-form-v2.html');
  await page.evaluate(() => document.fonts.ready);
  if (mode === 'no-snap') await page.addStyleTag({ content: '.v2-studies { scroll-snap-type: none !important; }' });
  if (mode === 'proximity') await page.addStyleTag({ content: '.v2-studies { scroll-snap-type: x proximity !important; }' });
  if (mode === 'no-contents') await page.addStyleTag({ content: '.v2-cinema-copy { display: block !important; }' });
  if (mode === 'no-hero-isolation') await page.addStyleTag({ content: '.v2-hero { isolation: auto !important; } .v2-hero-photo { z-index: 0 !important; }' });
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.focus(); await page.keyboard.press('Enter');
  await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  await page.evaluate(async () => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }));
  await page.keyboard.press('Escape'); await menu.click();
  await page.getByRole('navigation', { name: /^(V2 brand|Brand) navigation$/ }).getByRole('link', { name: 'Collection' }).click();
  await page.waitForFunction(() => document.activeElement?.id === 'v2-collection');
  result.steps.push('menu and native anchor passed');
  const studies = page.getByRole('group', { name: 'Collection studies' }).getByRole('button');
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('Tab'); await studies.nth(i).focus(); await page.keyboard.press('Enter');
    await studies.nth(i).evaluate(el => getComputedStyle(el).outlineWidth);
    result.steps.push(`study ${i + 1}`);
  }
  await studies.nth(2).click();
  await studies.nth(0).focus(); await page.keyboard.press('Enter');
  result.steps.push('selection reset');
  const root = mode === 'scoped-role' ? page.locator('#v2-lookbook') : page;
  const stage = mode === 'dom-locator' ? page.locator('.v2-cinema') : root.getByRole('region', { name: mode === 'exact-name' ? 'Cinematic lookbook, use arrow keys to change frame' : /Cinematic lookbook/, exact: mode === 'exact-name' });
  await stage.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  result.steps.push('lookbook scroll passed');
  await page.getByRole('button', { name: 'Frame 06: Closer to yourself.' }).click();
  result.steps.push('lookbook selection passed');
  await page.screenshot({ path: new URL(`firefox-${mode}.png`, import.meta.url).pathname });
  result.status = 'passed';
} catch (error) {
  result.status = 'failed'; result.error = error.message;
} finally {
  await browser.close();
  await writeFile(new URL(`firefox-${mode}.json`, import.meta.url), `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result));
}
