import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';

const records = JSON.parse(await readFile(new URL('./source-inventory.json', import.meta.url), 'utf8'));
const target = new URL('../../../public/fashion-assets/', import.meta.url);
const metadata = new URL('../../../src/website/production/photographs.ts', import.meta.url);
const selections = {
  'offset-coat-walking-silhouette': { key: 'silhouette', alt: 'Black-and-white full-length portrait of a model striding past concrete columns in an asymmetric charcoal coat and wide trousers.' },
  'offset-coat-rear-walk': { key: 'rear', alt: 'Rear view of a model walking through hard architectural shadows, with layered charcoal coat panels moving behind them.' },
  'offset-coat-stitching-close-up': { key: 'detail', alt: 'Close-up of dark, fibrous coat fabric with contrasting stitches along an angled seam above a deep fold.' },
  'offset-coat-seated-editorial': { key: 'seated', alt: 'A seated model in a charcoal coat against a concrete wall, with a raised knee and folded sleeves framing their hands.' },
};
await mkdir(target, { recursive: true });
const browser = await chromium.launch();
const inventory = [];
const photographs = {};
try {
  const page = await browser.newPage();
  for (const record of records) {
    const bytes = await readFile(new URL(`./originals/${record.stem}.png`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), record.sha256, record.stem);
    const data = `data:image/png;base64,${bytes.toString('base64')}`;
    const source = await page.evaluate(async data => {
      const image = new Image(); image.src = data; await image.decode();
      return { width: image.naturalWidth, height: image.naturalHeight };
    }, data);
    const widths = [...new Set([320, 640, 1024, source.width])].filter(width => width <= source.width).sort((a, b) => a - b);
    const variants = [];
    for (const width of widths) {
      const encoded = await page.evaluate(async ({ data, width }) => {
        const image = new Image(); image.src = data; await image.decode();
        if (width > image.naturalWidth) throw new Error('Upscaling is not permitted');
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.round(image.naturalHeight * width / image.naturalWidth);
        const context = canvas.getContext('2d');
        context.imageSmoothingQuality = 'high';
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const url = canvas.toDataURL('image/webp', 0.90);
        if (!url.startsWith('data:image/webp;')) throw new Error('WebP encoding unavailable');
        return { url, height: canvas.height };
      }, { data, width });
      const file = `${record.stem}-${width}.webp`;
      const result = Buffer.from(encoded.url.split(',')[1], 'base64');
      assert.equal(result.subarray(8, 12).toString(), 'WEBP');
      await writeFile(new URL(file, target), result);
      variants.push({ file, width, height: encoded.height, bytes: result.length, sha256: createHash('sha256').update(result).digest('hex') });
    }
    const selection = selections[record.stem];
    inventory.push({ ...record, sourceWidth: source.width, sourceHeight: source.height, inUse: !!selection, variants, encoding: 'Chromium canvas WebP quality 0.90; full frame; no upscaling' });
    if (selection) photographs[selection.key] = {
      src: `/fashion-assets/${variants.at(-1).file}`,
      srcSet: variants.map(v => `/fashion-assets/${v.file} ${v.width}w`).join(', '),
      width: source.width, height: source.height, alt: selection.alt,
    };
  }
  assert.equal(Object.keys(photographs).length, 4);
  await writeFile(metadata, `// Generated from the supplied originals by docs/production/photography/prepare-images.mjs.\nexport const photographs = ${JSON.stringify(photographs, null, 2)} as const;\n`);
  await writeFile(new URL('./asset-inventory.json', import.meta.url), `${JSON.stringify(inventory, null, 2)}\n`);
  console.log(`Preserved ${records.length} original hashes; encoded ${inventory.reduce((sum, item) => sum + item.variants.length, 0)} WebP variants; selected four editorial images.`);
} finally { await browser.close(); }
