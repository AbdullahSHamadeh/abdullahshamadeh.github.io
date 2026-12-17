const slider = document.querySelector("#slide");
const wipe = document.querySelector(".wipe");
const presets = document.querySelector(".presets");
const buttons = presets.querySelectorAll("button");
function showSplit() {
  const percent = slider.valueAsNumber;
  wipe.style.setProperty("--split", percent + "%");
  const text =
    percent === 0
      ? "Final render only"
      : percent === 100
        ? "Night map only"
        : percent + "% night map, " + (100 - percent) + "% final render";
  slider.setAttribute("aria-valuetext", text);
  for (const button of buttons)
    button.setAttribute("aria-pressed", String(button.dataset.size === slider.value));
}
for (const button of buttons) {
  button.addEventListener("click", () => {
    slider.value = button.dataset.size;
    showSplit();
  });
}
slider.addEventListener("input", showSplit);
slider.hidden = false;
presets.hidden = false;
document.querySelector("#hint").hidden = false;
showSplit();
