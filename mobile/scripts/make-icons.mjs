// Draws the Xantie CRM app icon + splash from the Xantie "X" mark
// (public/logo.svg on the site), so every Android icon/splash size is
// generated from the same source.
//
//   npm run icons    (from /mobile)   only the PNG sources below
//   npm run assets   (from /mobile)   the PNG sources, then every Android
//                                     icon/splash size from them
//
// Writes into ./assets/, which @capacitor/assets reads.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const mobile = path.resolve(here, '..');
const assets = path.resolve(mobile, 'assets');
fs.mkdirSync(assets, { recursive: true });

const BG = '#0a0a0a';
const LIME = '#8DC63F';
const GREY = '#555555';

// The mark from public/logo.svg, drawn on its own 44x44 grid.
const MARK_PATHS =
  `<polygon points="0,0 14,0 44,44 30,44" fill="${LIME}"/>` +
  `<polygon points="30,0 44,0 14,44 0,44" fill="${GREY}"/>` +
  `<polygon points="30,0 44,0 29,19 15,19" fill="${LIME}"/>` +
  `<polygon points="0,44 14,44 29,25 15,25" fill="${LIME}"/>`;

/** The mark on a 512 grid. `f` = fraction of the canvas the mark spans. */
function mark({ f = 0.6, bg = BG } = {}) {
  const span = 512 * f;
  const start = (512 - span) / 2;
  const scale = span / 44;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">` +
    (bg ? `<rect width="512" height="512" fill="${bg}"/>` : '') +
    `<g transform="translate(${start} ${start}) scale(${scale})">${MARK_PATHS}</g>` +
    `</svg>`,
  );
}

async function png(svg, size, file, { opaque = true } = {}) {
  let img = sharp(svg, { density: Math.ceil((72 * size) / 512) + 1 }).resize(size, size);
  if (opaque) img = img.flatten({ background: BG });
  await img.png().toFile(file);
  console.log('wrote', path.relative(mobile, file), `${size}x${size}`);
}

// Android icon source: one full-bleed square, no transparency.
await png(mark(), 1024, path.join(assets, 'icon-only.png'));
// Android adaptive icon: the launcher shows only the middle ~61% of the
// foreground layer, so the mark is drawn smaller to stay inside it.
await png(mark({ f: 0.42, bg: null }), 1024, path.join(assets, 'icon-foreground.png'), { opaque: false });
await sharp({ create: { width: 1024, height: 1024, channels: 3, background: BG } })
  .png().toFile(path.join(assets, 'icon-background.png'));
console.log('wrote assets/icon-background.png 1024x1024');

// Splash: the mark, small, centred on the app background.
const logo = await sharp(mark({ f: 0.8, bg: null }), { density: 144 }).resize(560, 560).png().toBuffer();
for (const name of ['splash.png', 'splash-dark.png']) {
  await sharp({ create: { width: 2732, height: 2732, channels: 3, background: BG } })
    .composite([{ input: logo, gravity: 'centre' }])
    .png().toFile(path.join(assets, name));
  console.log(`wrote assets/${name} 2732x2732`);
}
