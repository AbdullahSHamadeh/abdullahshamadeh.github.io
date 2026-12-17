/* A decorative ribbon for the EventFlow cover. Run from this directory with Node. */
import { writeFileSync } from "node:fs";
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" fill="none">
<defs>
<radialGradient id="a" cx=".8" cy=".97" r=".97"><stop stop-color="#2b317b"/><stop offset=".68" stop-color="#0e1839"/><stop offset="1" stop-color="#0a1229"/></radialGradient>
<linearGradient id="b"><stop stop-color="#4153e9"/><stop offset=".25" stop-color="#75bdff"/><stop offset=".47" stop-color="#8280ff"/><stop offset=".66" stop-color="#bb93ff"/><stop offset=".9" stop-color="#ffac6f"/><stop offset="1" stop-color="#f78058"/></linearGradient>
</defs>
<path d="M0 0h800v480H0z" fill="url(#a)"/>`;
for (let i = 0; i < 53; i++) {
  const t = i / 52;
  const a = 70 + 165 * t;
  const b = 356 + 155 * t;
  const c = 260 - 160 * t;
  const d = 340 + 150 * Math.sin(t * 6.28);
  const path = `M-40 ${a.toFixed()}C145 ${(a - 315 * t).toFixed()} 213 ${b.toFixed()} 414 ${(322 + 76 * t).toFixed()}S635 ${c.toFixed()} 845 ${d.toFixed()}`;
  svg += `<path d="${path}" stroke="url(#b)" stroke-width="${i % 13 === 0 ? 2 : 1}" opacity="${(0.5 + 0.36 * Math.cos(t * 11)).toFixed(2)}"/>`;
}
for (let i = 0; i < 192; i++) {
  const x = (i * 387) % 800,
    y = (i * 233) % 480;
  svg += `<circle fill="${x > 610 ? "#ffc58a" : "#9bd2ff"}" cx="${x}" cy="${y}" r="${i % 9 === 0 ? 1.4 : 0.68}" opacity=".6"/>`;
}
writeFileSync(new URL("../docs/images/flow.svg", import.meta.url), svg + "</svg>\n");
