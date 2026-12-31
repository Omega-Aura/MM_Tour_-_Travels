// Converts the raw photos in ../Public/Gallery/<Category>/ into WebP files in
// src/assets/gallery/<category>/. Each sub-folder becomes a gallery category.
// Usage: npm run gallery [-- <source-folder>]
import { readdir, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root   = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(process.argv[2] ?? path.join(root, '..', 'Public', 'Gallery'));
const output = path.join(root, 'src', 'assets', 'gallery');

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|tiff?|heic|heif)$/i;
const MAX_SIZE  = 1920;

// "simla web" -> "simla", "Kashmir web" -> "kashmir"
const toSlug = (name) =>
  name.replace(/\s+web$/i, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

await rm(output, { recursive: true, force: true });

let total = 0;
for (const dir of await readdir(source, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const slug  = toSlug(dir.name);
  const files = (await readdir(path.join(source, dir.name))).filter(f => IMAGE_EXT.test(f)).sort();
  if (!slug || files.length === 0) {
    console.log(`skip  ${dir.name} (no images)`);
    continue;
  }

  await mkdir(path.join(output, slug), { recursive: true });
  for (const file of files) {
    const out = path.join(output, slug, file.replace(/\.[^.]+$/, '.webp'));
    await sharp(path.join(source, dir.name, file))
      .rotate()
      .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(out);
    total++;
  }
  console.log(`ok    ${dir.name} -> ${slug}/ (${files.length} images)`);
}
console.log(`Done: ${total} images written to ${path.relative(root, output)}`);
