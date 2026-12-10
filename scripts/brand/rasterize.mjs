// Turns the SVG sources from generate.py into the PNG/ICO files served from public/.
// Run via generate.py (or `node scripts/brand/rasterize.mjs` after it has written scripts/brand/out/).
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = new URL('./out/', import.meta.url);
const PUBLIC = new URL('../../public/', import.meta.url);

// Render an SVG at `size` px: draw at 4× then downscale, which keeps small icons crisp.
async function png(svgName, size, { flatten = false } = {}) {
	const svg = await readFile(new URL(svgName, OUT));
	const meta = await sharp(svg).metadata();
	let img = sharp(svg, { density: (72 * size * 4) / meta.width }).resize(size, size, { kernel: 'lanczos3' });
	if (flatten) img = img.flatten({ background: '#bc4a30' });
	return img.png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
}

// Minimal .ico container holding PNG images (supported by every browser and Windows Vista+).
function ico(images) {
	const header = Buffer.alloc(6);
	header.writeUInt16LE(0, 0);
	header.writeUInt16LE(1, 2); // type: icon
	header.writeUInt16LE(images.length, 4);
	const entries = [];
	let offset = 6 + 16 * images.length;
	for (const { size, data } of images) {
		const e = Buffer.alloc(16);
		e.writeUInt8(size >= 256 ? 0 : size, 0);
		e.writeUInt8(size >= 256 ? 0 : size, 1);
		e.writeUInt8(0, 2); // palette
		e.writeUInt8(0, 3); // reserved
		e.writeUInt16LE(1, 4); // colour planes
		e.writeUInt16LE(32, 6); // bits per pixel
		e.writeUInt32LE(data.length, 8);
		e.writeUInt32LE(offset, 12);
		offset += data.length;
		entries.push(e);
	}
	return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

const write = (name, data) => writeFile(new URL(name, PUBLIC), data);

const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await png('favicon.svg', size) })));
await write('favicon.ico', ico(icoImages));

await write('apple-touch-icon.png', await png('icon-full-bleed.svg', 180, { flatten: true }));
await write('icon-192.png', await png('icon-any.svg', 192));
await write('icon-512.png', await png('icon-any.svg', 512));
await write('icon-maskable-512.png', await png('icon-maskable.svg', 512, { flatten: true }));

for (const lang of ['es', 'en']) {
	const svg = await readFile(new URL(`og-${lang}.svg`, OUT));
	const data = await sharp(svg, { density: 72 })
		.flatten({ background: '#fffdfa' })
		.png({ compressionLevel: 9, adaptiveFiltering: true, palette: false })
		.toBuffer();
	await write(`og-${lang}.png`, data);
}

console.log('Wrote favicon.ico, apple-touch-icon.png, icon-192/512.png, icon-maskable-512.png, og-es/en.png');
