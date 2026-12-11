/**
 * خريطة ليبيا دقيقة جغرافياً من Natural Earth (world-atlas)
 * مع تعبئة غابة من صور الغوص الحالية.
 */
import fs from 'fs';
import path from 'path';
import https from 'https';
import sharp from 'sharp';
import { feature } from 'topojson-client';
import { geoMercator, geoPath } from 'd3-geo';

const SIZE = 2048;
const OUT = path.resolve('public/nature/dive-01-libya.jpg');
const FOREST = path.resolve('public/nature/dive-02-canopy.jpg');
const LIBYA_ID = '434'; // Natural Earth / world-atlas

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchJson(res.headers.location).then(resolve, reject);
          return;
        }
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on('error', reject);
  });
}

// 10m = حدود أدق لليبيا (خليج سرت والحدود الجنوبية أوضح)
const topo = await fetchJson('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-10m.json');
const countries = feature(topo, topo.objects.countries);
const libya = countries.features.find((f) => String(f.id) === LIBYA_ID);
if (!libya) {
  console.error('Libya feature not found. Available sample ids:', countries.features.slice(0, 5).map((f) => f.id));
  process.exit(1);
}

const pad = 140;
const projection = geoMercator().fitExtent(
  [
    [pad, pad],
    [SIZE - pad, SIZE - pad],
  ],
  libya,
);
const pathGen = geoPath(projection);
const d = pathGen(libya);
if (!d) {
  console.error('Failed to project Libya path');
  process.exit(1);
}

// Ocean / deep background
const bgSvg = Buffer.from(`
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="ocean" cx="50%" cy="45%" r="70%">
      <stop offset="0%" stop-color="#0c2a24"/>
      <stop offset="55%" stop-color="#071611"/>
      <stop offset="100%" stop-color="#040c0a"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#ocean)"/>
</svg>`);

// قناع دقيق: أبيض داخل ليبيا فقط، وشفاف خارجها (مهم لـ dest-in)
const maskSvg = Buffer.from(`
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <path d="${d}" fill="#ffffff"/>
</svg>`);

// Gold border stroke on top
const borderSvg = Buffer.from(`
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E8C56A"/>
      <stop offset="50%" stop-color="#C9A24B"/>
      <stop offset="100%" stop-color="#2D8A5C"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <path d="${d}" fill="none" stroke="url(#g)" stroke-width="10" filter="url(#glow)" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="#F7F4EE" stroke-opacity="0.35" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`);

const forestBuf = await sharp(FOREST)
  .resize(SIZE, SIZE, { fit: 'cover' })
  .modulate({ saturation: 1.08, brightness: 1.02 })
  .toBuffer();

const forestOnLibya = await sharp(forestBuf)
  .composite([{ input: await sharp(maskSvg).png().toBuffer(), blend: 'dest-in' }])
  .png()
  .toBuffer();

// Soft inner shade to keep map readable
const shadeSvg = Buffer.from(`
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="v" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="#000" stop-opacity="0"/>
      <stop offset="70%" stop-color="#000" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.35"/>
    </radialGradient>
  </defs>
  <path d="${d}" fill="url(#v)"/>
</svg>`);

const finalImg = await sharp(bgSvg)
  .composite([
    { input: forestOnLibya, blend: 'over' },
    { input: await sharp(shadeSvg).png().toBuffer(), blend: 'over' },
    { input: await sharp(borderSvg).png().toBuffer(), blend: 'over' },
  ])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(OUT);

// Also refresh the legacy filename used earlier if still referenced
await sharp(OUT).toFile(path.resolve('public/nature/00-libya-map.jpg'));

console.log('Accurate Libya map written:', OUT, finalImg);
