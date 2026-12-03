import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const MAX_WIDTH = {
  partners: 440,
  team: 800,
  Founder: 1400,
  default: 1920,
};

const SKIP = ['node_modules', '.next'];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (SKIP.includes(e.name)) return [];
    return e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)];
  });
}

for (const file of walk('public')) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const folder = path.basename(path.dirname(file));
  const width = MAX_WIDTH[folder] ?? MAX_WIDTH.default;
  const out = file.replace(/\.(png|jpe?g)$/i, '.webp');

  try {
    await sharp(file, { limitInputPixels: false })
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(out);
    console.log(file, '→', (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
  } catch (err) {
    console.log('FAILED:', file, err.message);
  }
}