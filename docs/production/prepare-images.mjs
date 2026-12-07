import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

// Re-encode the approved photographs without cropping or upscaling.
const source = new URL('../../src/website/exploration-claude/assets/', import.meta.url);
const target = new URL('../../src/website/production/assets/', import.meta.url);
await mkdir(target, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const inventory = [];
  for (let frame = 0; frame < 3; frame++) {
    const bytes = await readFile(new URL(`raw-${frame}.jpg`, source));
    for (const width of [320, 512]) {
      const encoded = await page.evaluate(async ({ data, width }) => {
        const image = new Image();
        image.src = data;
        await image.decode();
        if (width > image.naturalWidth) throw new Error('Upscaling is not allowed');
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.round(image.naturalHeight * width / image.naturalWidth);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        const url = canvas.toDataURL('image/webp', 0.9);
        if (!url.startsWith('data:image/webp;')) throw new Error('WebP encoding unavailable');
        return { url, height: canvas.height };
      }, { data: `data:image/jpeg;base64,${bytes.toString('base64')}`, width });
      const file = `coat-${frame}-${width}.webp`;
      const result = Buffer.from(encoded.url.split(',')[1], 'base64');
      await writeFile(new URL(file, target), result);
      inventory.push({ file, width, height: encoded.height, bytes: result.length, source: `raw-${frame}.jpg`, sourceWidth: 512, upscaled: false });
    }
  }
  await writeFile(new URL('./asset-inventory.json', import.meta.url), `${JSON.stringify(inventory, null, 2)}\n`);
  console.log('Encoded six responsive WebP assets at original or smaller dimensions.');
} finally {
  await browser.close();
}
