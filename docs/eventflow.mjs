import { examples, describe } from "./pairs.mjs";
const root = document.getElementById("sequence");
const indicator = document.getElementById("number");
const summary = document.getElementById("insight");
const pairs = document.getElementById("pairs");
let index = 0;
function render(next) {
  index = next % examples.length;
  const sequence = examples[index];
  const analysis = describe(sequence);
  [...root.children].forEach((tile, i) => {
    const updated = tile.textContent !== sequence[i];
    tile.textContent = sequence[i];
    tile.classList.toggle("w", sequence[i] === "W");
    if (updated && tile.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tile.animate(
        [
          { opacity: 0.65, transform: "translateY(-5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 220, easing: "ease-out" },
      );
    }
  });
  pairs.textContent = analysis.pairs.join(", ");
  summary.textContent = analysis.explanation;
  indicator.textContent = index + 1 + " / " + examples.length;
}
render(0);
document.getElementById("change").addEventListener("click", () => render(index + 1));
document.querySelector(".reset").addEventListener("click", () => render(0));
document.querySelector(".chooser").hidden = false;
