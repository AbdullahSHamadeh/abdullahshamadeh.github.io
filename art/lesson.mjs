// Rebuild the miniature on the homepage from the same 45 class totals as the lesson.
import { writeFileSync } from "node:fs";
import { counts } from "../docs/lesson.mjs";
const bars = counts.map(
  (n, i) =>
    `<rect x="${12 * i + 2}" y="${132 - 12 * n}" width="8" height="${n * 12}" rx="2" fill="${i >= 15 && i < 30 ? "#ffaa68" : "#93cdff"}"/>`,
);
writeFileSync(
  new URL("../docs/images/lesson.svg", import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 134">
<path d="M0 12h540M0 72h540" stroke="#506488" stroke-dasharray="3 5"/>
${bars.join("\n")}
</svg>\n`,
);
