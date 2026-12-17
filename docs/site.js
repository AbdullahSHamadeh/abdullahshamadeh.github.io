/* The hero stays static if scripts are blocked. */
const clock = document.getElementById("clock");
const formatTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dubai",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function showTime() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = formatTime.format(now) + " GST";
}
showTime();
setInterval(showTime, 10000);

const sky = document.querySelector(".sky");
const stars = sky.querySelector(".stars");
const button = document.getElementById("motion");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
for (let i = 1; i <= 42; i++) {
  const star = document.createElement("i");
  const x = (i * 61.8034) % 100;
  star.style.left = x + "%";
  star.style.top = ((i * 37.51) % (84 - x * 0.66)) + "%";
  star.style.setProperty("--delay", -((i * 1.757) % 5) + "s");
  stars.append(star);
}
function animate(enabled) {
  sky.classList.toggle("moving", enabled);
  button.setAttribute("aria-label", enabled ? "Pause sky animation" : "Play sky animation");
  button.querySelector("use").setAttribute("href", enabled ? "#pause" : "#play");
}
animate(!motion.matches);
button.hidden = false;
button.addEventListener("click", () => animate(!sky.classList.contains("moving")));
motion.addEventListener("change", () => animate(!motion.matches));
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => sky.classList.toggle("offscreen", !entry.isIntersecting)).observe(
    sky,
  );
}
function revealProject() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
revealProject();
window.addEventListener("hashchange", revealProject);
