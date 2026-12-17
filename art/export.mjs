// Publish responsive versions from the two lossless C++ renders.
// See README.md for the graphics-only Node dependencies.
import sharp from "sharp";
import { openSync } from "fontkit";
import { fileURLToPath } from "node:url";

const local = (path) => fileURLToPath(new URL(path, import.meta.url));
const output = (name) => local("../docs/images/" + name);
const [globe, map, banner] = process.argv.slice(2);
if (!globe || !map || !banner)
  throw Error("Expected globe.webp, map.webp and a destination for the profile WebP.");
for (const [src, base] of [
  [globe, "gulf"],
  [map, "night"],
]) {
  const { width, height } = await sharp(src).metadata();
  if (width !== 5040 || height !== 2700) throw Error("Use the 3x master for " + src);
  for (const w of [1260, 1680, 2520, 3360, 5040]) {
    await sharp(src)
      .resize(w)
      .webp({ quality: w === 5040 ? 95 : 94, effort: 5, smartSubsample: true })
      .toFile(output(base + "-" + w + ".webp"));
  }
}

// Typeset the covers at output size, without relying on system font substitution.
const font = (name, wght) => openSync(local("../docs/fonts/" + name + ".woff2")).getVariation({ wght });
const display = font("manrope", 635),
  body = font("dm-sans", 505);
function label(str, x, y, size, face = display, spacing = -0.048, ink = "#f6f8ff") {
  const s = size / face.unitsPerEm;
  const { glyphs, positions } = face.layout(str);
  return glyphs
    .map((g, i) => {
      const { xOffset, yOffset, xAdvance } = positions[i];
      const path =
        '<path fill="' +
        ink +
        '" transform="translate(' +
        (x + xOffset * s) +
        " " +
        (y - yOffset * s) +
        ") scale(" +
        s +
        " " +
        -s +
        ')" d="' +
        g.path.toSVG() +
        '"/>';
      x += xAdvance * s + spacing * size + (g.codePoints.includes(32) ? 0.084 * size : 0);
      return path;
    })
    .join("");
}
function cover(w, h, scale, lines) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}">
 <defs><linearGradient id="d"><stop offset=".25" stop-color="#060911" stop-opacity=".54"/><stop offset=".43" stop-color="#060911" stop-opacity=".48"/><stop offset=".59" stop-color="#060911" stop-opacity="0"/></linearGradient></defs>
 <rect width="100%" height="100%" fill="url(#d)"/>${lines.join("")}</svg>`;
  return [{ input: Buffer.from(svg) }];
}
await sharp(globe)
  .extract({ left: 0, top: 303, width: 5040, height: 1650 })
  .resize(3360, 1100)
  .composite(
    cover(1680, 550, 2, [
      label("Abdullah Hamadeh", 82, 267, 83),
      label("AI engineering at MBZUAI", 86, 341, 34, body, -0.018, "#e2e9fb"),
      '<circle cx="513" cy="330" r="4.5" fill="#ffaa68"/>',
      label("Abu Dhabi, UAE", 540, 341, 34, body, -0.018, "#e2e9fb"),
    ]),
  )
  .webp({ lossless: true, effort: 6 })
  .toFile(banner);
await sharp(globe)
  .resize(2400, 1260)
  .composite(
    cover(1200, 630, 2, [
      label("Abdullah", 76, 272, 102),
      label("Hamadeh", 76, 376, 102),
      label("AI engineering at MBZUAI", 80, 448, 30, body, -0.012, "#e2e9fb"),
    ]),
  )
  .jpeg({ quality: 96, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile(output("abu-dhabi-preview.jpg"));
