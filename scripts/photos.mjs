// Exports founder photos (uncropped, just resized) as WebP with EXIF/GPS stripped. Usage: node scripts/photos.mjs
import sharp from 'sharp';
const jobs = [
  { src: 'content/fotos/avila-original.jpg', out: 'avila' },
  { src: 'content/fotos/mayra-original.jpeg', out: 'mayra' },
];
for (const j of jobs) {
  for (const w of [480, 960]) {
    await sharp(j.src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/fundadores/${j.out}-${w}.webp`);
  }
}
console.log('ok');
