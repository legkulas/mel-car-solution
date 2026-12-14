/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const TARGET_DIRS = [
  path.join(PUBLIC_DIR, 'images', 'services'),
  path.join(PUBLIC_DIR, 'images', 'hero'),
  PUBLIC_DIR,
];

async function optimizeImages() {
  const results = [];
  let totalOriginal = 0;
  let totalWebP = 0;
  let totalAvif = 0;

  for (const dir of TARGET_DIRS) {
    if (!fs.existsSync(dir)) {
      continue;
    }

    const files = fs.readdirSync(dir);

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();

      if (ext !== '.png' && ext !== '.jpg' && ext !== '.jpeg') {
        continue;
      }

      const baseName = path.basename(file, ext);
      const inputPath = path.join(dir, file);
      const originalStat = fs.statSync(inputPath);
      totalOriginal += originalStat.size;

      const webpPath = path.join(dir, `${baseName}.webp`);
      const avifPath = path.join(dir, `${baseName}.avif`);

      // WebP conversion (lossy quality 82, effort 6)
      await sharp(inputPath)
        .webp({ quality: 82, effort: 6 })
        .toFile(webpPath);
      const webpStat = fs.statSync(webpPath);
      totalWebP += webpStat.size;

      // AVIF conversion (lossy quality 72, effort 6)
      await sharp(inputPath)
        .avif({ quality: 72, effort: 6 })
        .toFile(avifPath);
      const avifStat = fs.statSync(avifPath);
      totalAvif += avifStat.size;

      const savingsWebP = (((originalStat.size - webpStat.size) / originalStat.size) * 100).toFixed(1);
      const savingsAvif = (((originalStat.size - avifStat.size) / originalStat.size) * 100).toFixed(1);

      results.push({
        file,
        dir: path.relative(PUBLIC_DIR, dir) || 'root',
        originalKB: (originalStat.size / 1024).toFixed(1),
        webpKB: (webpStat.size / 1024).toFixed(1),
        avifKB: (avifStat.size / 1024).toFixed(1),
        savingsWebP: `${savingsWebP}%`,
        savingsAvif: `${savingsAvif}%`,
      });
    }
  }

  console.table(results);
  console.log('--- SUMMARY ---');
  console.log(`Original Total: ${(totalOriginal / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`WebP Total:     ${(totalWebP / (1024 * 1024)).toFixed(2)} MB (${(((totalOriginal - totalWebP) / totalOriginal) * 100).toFixed(1)}% savings)`);
  console.log(`AVIF Total:     ${(totalAvif / (1024 * 1024)).toFixed(2)} MB (${(((totalOriginal - totalAvif) / totalOriginal) * 100).toFixed(1)}% savings)`);
}

optimizeImages().catch(err => {
  console.error('Optimization error:', err);
  process.exit(1);
});
