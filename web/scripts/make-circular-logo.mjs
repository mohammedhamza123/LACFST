import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const src = path.resolve('../imeg/شعار_الموقع.jpg');
const outDir = path.resolve('public');
const outAssets = path.resolve('src/assets');
const outImeg = path.resolve('../imeg');
const SIZE = 1024;
const PAD = 96;

const trimmed = await sharp(src)
  .trim({ threshold: 14 })
  .ensureAlpha()
  .toBuffer({ resolveWithObject: true });

const inner = SIZE - PAD * 2;
const fitted = await sharp(trimmed.data)
  .resize(inner, inner, {
    fit: 'contain',
    background: { r: 255, g: 255, b: 255, alpha: 0 },
  })
  .png()
  .toBuffer();

// Soft white disc for clean circular mark
const disc = await sharp({
  create: {
    width: SIZE,
    height: SIZE,
    channels: 4,
    background: { r: 255, g: 255, b: 255, alpha: 255 },
  },
})
  .png()
  .toBuffer();

const composed = await sharp(disc)
  .composite([{ input: fitted, gravity: 'centre' }])
  .png()
  .toBuffer();

const circleSvg = Buffer.from(`
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="${SIZE / 2}" cy="${SIZE / 2}" r="${SIZE / 2}" fill="#fff"/>
</svg>`);

const circular = await sharp(composed)
  .composite([{ input: circleSvg, blend: 'dest-in' }])
  .png()
  .toBuffer();

const ringSvg = Buffer.from(`
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#C9A24B"/>
      <stop offset="45%" stop-color="#2D8A5C"/>
      <stop offset="100%" stop-color="#0F5132"/>
    </linearGradient>
  </defs>
  <circle cx="${SIZE / 2}" cy="${SIZE / 2}" r="${SIZE / 2 - 11}" fill="none" stroke="url(#g)" stroke-width="20"/>
  <circle cx="${SIZE / 2}" cy="${SIZE / 2}" r="${SIZE / 2 - 2}" fill="none" stroke="rgba(15,81,50,0.22)" stroke-width="5"/>
</svg>`);

const finalBuf = await sharp(circular)
  .composite([{ input: ringSvg, blend: 'over' }])
  .png()
  .toBuffer();

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(outAssets, { recursive: true });
fs.mkdirSync(outImeg, { recursive: true });

await sharp(finalBuf).toFile(path.join(outDir, 'logo-circular.png'));
await sharp(finalBuf).resize(512, 512).toFile(path.join(outDir, 'logo-circular-512.png'));
await sharp(finalBuf).resize(192, 192).toFile(path.join(outDir, 'apple-touch-icon.png'));
await sharp(finalBuf).resize(64, 64).png().toFile(path.join(outDir, 'favicon-64.png'));
await sharp(finalBuf).toFile(path.join(outImeg, 'شعار_الموقع_دائري.png'));
fs.copyFileSync(path.join(outDir, 'logo-circular.png'), path.join(outAssets, 'logo-circular.png'));

// Also overwrite a clean circular JPG preview in imeg for the user
await sharp(finalBuf)
  .flatten({ background: { r: 255, g: 255, b: 255 } })
  .jpeg({ quality: 92 })
  .toFile(path.join(outImeg, 'شعار_الموقع_دائري.jpg'));

console.log('Circular logo created successfully');
