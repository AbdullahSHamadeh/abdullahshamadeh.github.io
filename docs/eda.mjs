import { counts, topics, moment } from "./lesson.mjs";
const get = (id) => document.getElementById(id);
const slider = get("minute");
const buttons = [...get("topics").querySelectorAll("button")];
const answers = document.querySelector(".answers");
const bars = counts.map((n) => {
  const bar = document.createElement("span");
  bar.style.height = n * 10 + "%";
  get("columns").append(bar);
  return bar;
});
let active;
function practice(topic) {
  get("prompt").textContent = topic.prompt;
  get("question").textContent = topic.question;
  get("recap").open = false;
  get("example").textContent = topic.recap;
  const feedback = get("feedback");
  feedback.textContent = "Choose an answer. Only you see the result.";
  delete feedback.dataset.result;
  answers.replaceChildren();
  topic.answers.forEach((label, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.textContent = label;
    option.setAttribute("aria-pressed", "false");
    option.addEventListener("click", () => {
      for (const item of answers.children) item.setAttribute("aria-pressed", String(item === option));
      const ok = index === topic.correct;
      feedback.dataset.result = ok ? "correct" : "retry";
      feedback.textContent = (ok ? "Correct. " : "Try again. ") + topic.feedback[index];
    });
    answers.append(option);
  });
}
function show() {
  const minute = slider.valueAsNumber;
  const { topic, count, clock } = moment(minute);
  get("count").textContent = count;
  get("topic").textContent = topic.name;
  get("time").textContent = clock;
  slider.setAttribute(
    "aria-valuetext",
    minute + " minutes, " + topic.name + ", " + count + " of 10 marked on task",
  );
  bars.forEach((bar, i) => {
    bar.classList.toggle("selected", i === minute);
    bar.classList.toggle("current", Math.floor(i / 15) === topics.indexOf(topic));
  });
  if (active === topic) return;
  active = topic;
  buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(topics[i] === topic)));
  practice(topic);
}
buttons.forEach((b, i) =>
  b.addEventListener("click", () => {
    slider.value = topics[i].example;
    show();
  }),
);
slider.addEventListener("input", show);
show();
document.querySelector(".console").hidden = false;
