// Usage: npm run optimize-images
// Regenerates static/og/*.jpg and converts new PNG/JPG files in static/images
// to WebP (max 2000px wide), rewriting references in src/. Already-converted
// files are skipped. Note: OG sources below must exist (now as .webp).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const root = process.argv[2] ?? process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const sharp = require('sharp');

const imgDir = path.join(root, 'static/images');
const ogDir = path.join(root, 'static/og');
fs.mkdirSync(ogDir, { recursive: true });

// 1. Open Graph images (1200x630 JPG), generated from the full-size sources.
const og = {
  default: 'faviconHighRes.webp', home: 'BEN/BEN1.webp', aboutme: 'AboutMe/aboutme.webp',
  ben: 'BEN/BEN1.webp', eventphotography: 'EventPhotos/1.webp', growceries: 'Growceries/Grow1.webp',
  lys: 'LYS/LYS1.webp', spot: 'Spot/Spot1.webp', traumpalast: 'Traumpalast/Traum1.webp',
  xtend: 'Xtend/xtend.webp', respiratorysystem: 'RespyCard.webp', photo: 'gallerie/17.webp',
  playground: 'XtendCard_mobile.webp'
};
for (const [name, src] of Object.entries(og)) {
  const fit = name === 'default' ? 'contain' : 'cover';
  await sharp(path.join(imgDir, src))
    .resize(1200, 630, { fit, background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ogDir, `${name}.jpg`));
}

// 2. Convert raster images to WebP (max 2000px wide), keep only if smaller.
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const mapping = {};
let before = 0, after = 0;
for (const file of walk(imgDir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const size = fs.statSync(file).size;
  const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
  if (fs.existsSync(out)) continue;
  const buf = await sharp(file).rotate()
    .resize({ width: 2000, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 }).toBuffer();
  before += size;
  if (buf.length < size) {
    fs.writeFileSync(out, buf);
    fs.unlinkSync(file);
    mapping[path.relative(imgDir, file)] = path.relative(imgDir, out);
    after += buf.length;
  } else {
    after += size;
  }
}
console.log(`images: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB, converted ${Object.keys(mapping).length}`);

// 3. Rewrite references in source files.
const srcFiles = walk(path.join(root, 'src')).filter((f) => /\.(svelte|js|css|html)$/.test(f));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let edits = 0;
for (const f of srcFiles) {
  let s = fs.readFileSync(f, 'utf8'), orig = s;
  for (const [from, to] of Object.entries(mapping)) {
    s = s.replace(new RegExp(`images/${esc(from)}(?![\\w.])`, 'g'), `images/${to}`);
  }
  if (s !== orig) { fs.writeFileSync(f, s); edits++; }
}
console.log(`updated references in ${edits} files`);

