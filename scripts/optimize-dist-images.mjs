import fs from 'node:fs/promises';
import path from 'node:path';

const IMAGES_DIR = path.resolve('dist/images');
const MAX_WIDTH = 1600;
const SIZE_THRESHOLD_BYTES = 260 * 1024; // Optimize any image > 260 KB

async function optimizeImage(sharp, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) return null;

  const stat = await fs.stat(filePath);
  if (stat.size <= SIZE_THRESHOLD_BYTES) return null;

  const inputBuffer = await fs.readFile(filePath);
  const base = sharp(inputBuffer, { failOn: 'none' }).rotate();
  const meta = await base.metadata();

  const pipeline =
    meta.width && meta.width > MAX_WIDTH
      ? base.resize({ width: MAX_WIDTH, withoutEnlargement: true })
      : base;

  let outputBuffer;
  if (ext === '.jpg' || ext === '.jpeg') {
    outputBuffer = await pipeline
      .jpeg({ quality: 80, progressive: true, mozjpeg: true })
      .toBuffer();
  } else if (ext === '.webp') {
    outputBuffer = await pipeline
      .webp({ quality: 80, effort: 4 })
      .toBuffer();
  } else if (ext === '.png') {
    outputBuffer = await pipeline
      .png({ compressionLevel: 9, palette: true, quality: 85 })
      .toBuffer();
  } else {
    return null;
  }

  if (outputBuffer && outputBuffer.length < stat.size) {
    await fs.writeFile(filePath, outputBuffer);
    return {
      file: path.basename(filePath),
      beforeKB: Math.round(stat.size / 1024),
      afterKB: Math.round(outputBuffer.length / 1024),
    };
  }
  return null;
}

async function run() {
  let sharp;
  try {
    const mod = await import('sharp');
    sharp = mod.default;
  } catch {
    console.log('[optimize-images] sharp unavailable in this environment, skipping.');
    return;
  }

  try {
    await fs.access(IMAGES_DIR);
  } catch {
    return;
  }

  const entries = await fs.readdir(IMAGES_DIR, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const fullPath = path.join(IMAGES_DIR, entry.name);
    try {
      const res = await optimizeImage(sharp, fullPath);
      if (res) results.push(res);
    } catch (err) {
      console.warn(`[optimize-images] Skipped ${entry.name}:`, err?.message || err);
    }
  }

  if (results.length > 0) {
    const savedKB = results.reduce((sum, r) => sum + (r.beforeKB - r.afterKB), 0);
    console.log(`[optimize-images] Optimized ${results.length} image(s), saved ${savedKB} KB:`);
    for (const r of results) {
      console.log(`  - ${r.file}: ${r.beforeKB} KB -> ${r.afterKB} KB`);
    }
  } else {
    console.log('[optimize-images] All images already web-optimized.');
  }
}

run();
