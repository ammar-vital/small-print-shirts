// Builds web-sized copies of the brand assets into public/.
// Run from the website folder: node scripts/prepare-assets.mjs
// Source files live in brand-assets/ (the full-resolution originals).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("brand-assets");
const OUT = path.resolve("public");
const slugs = ["me-at-3-am", "monday-again", "i-said-one-bite", "this-is-fine", "do-not-disturb"];
const byNumber = (dir) =>
  Object.fromEntries(
    fs.readdirSync(path.join(SRC, dir)).filter((f) => /^\d\d/.test(f)).map((f) => [Number(f.slice(0, 2)), f])
  );

fs.mkdirSync(path.join(OUT, "art"), { recursive: true });
fs.mkdirSync(path.join(OUT, "stories"), { recursive: true });
fs.mkdirSync(path.join(OUT, "models"), { recursive: true });

// Transparent cut-out artwork -> WebP with alpha
const art = byNumber("02 Original Artwork");
for (const [n, file] of Object.entries(art)) {
  await sharp(path.join(SRC, "02 Original Artwork", file))
    .resize({ width: 900 })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(path.join(OUT, "art", `${slugs[n - 1]}.webp`));
}

// Facebook stories -> vertical web images
const stories = byNumber("05 Facebook Stories");
for (const [n, file] of Object.entries(stories)) {
  await sharp(path.join(SRC, "05 Facebook Stories", file))
    .resize({ width: 720 })
    .webp({ quality: 78 })
    .toFile(path.join(OUT, "stories", `${slugs[n - 1]}.webp`));
}

// Banners
for (const [file, name] of [["01 - Character Collection.jpg", "characters"], ["02 - Shirt Collection.jpg", "shirts"]]) {
  await sharp(path.join(SRC, "06 Website Banners", file))
    .resize({ width: 2000 })
    .webp({ quality: 78 })
    .toFile(path.join(OUT, "images", `banner-${name}.webp`));
}

// 3D models: copied as-is
const models = byNumber("07 3D Concepts");
for (const [n, file] of Object.entries(models)) {
  fs.copyFileSync(path.join(SRC, "07 3D Concepts", file), path.join(OUT, "models", `${slugs[n - 1]}.glb`));
}

console.log("done");
