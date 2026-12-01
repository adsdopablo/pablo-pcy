// Resizes host photos and strips ALL metadata (EXIF, GPS, ICC comments).
// Usage: node scripts/process-images.mjs <src-dir>
// Expects files 1.jpg..4.jpg; output order puts photo 2 first (featured).
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const src = process.argv[2];
if (!src) { console.error("Pass the source directory"); process.exit(1); }
const order = ["2.jpg", "1.jpg", "3.jpg", "4.jpg"];
const out = path.resolve("public/images/host");
fs.mkdirSync(out, { recursive: true });
let i = 1;
for (const f of order) {
  const input = path.join(src, f);
  const dest = path.join(out, `pablo-${i}.jpg`);
  // .rotate() applies EXIF orientation; sharp drops metadata unless withMetadata() is called.
  const info = await sharp(input).rotate().resize({ width: 1200, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(dest);
  console.log(dest, info.width + "x" + info.height, info.size);
  i++;
}
