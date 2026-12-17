import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { topics, counts, moment } from "../docs/lesson.mjs";

test("All 45 simulated minutes have a valid count, topic and timestamp", () => {
  assert.equal(counts.length, 45);
  counts.forEach((value, i) => {
    assert.ok(Number.isInteger(value) && value >= 0 && value <= 10);
    assert.equal(moment(i).clock, String(i).padStart(2, "0") + ":00");
    assert.equal(moment(i).topic.name, i < 15 ? "Limits" : i < 30 ? "Derivatives" : "Proofs");
  });
  for (const i of [-1, 45, 0.5, NaN]) assert.throws(() => moment(i), RangeError);
  assert.equal(moment(18).count, 5);
});
test("Topic jumps and answers match the practice questions", () => {
  assert.deepEqual(
    topics.map((t) => t.answers[t.correct]),
    ["3", "6", "2(m + n + 1)"],
  );
  for (const t of topics) {
    assert.equal(moment(t.example).topic, t);
    assert.equal(new Set(t.answers).size, 3);
    assert.equal(t.feedback.length, t.answers.length);
    assert.ok(t.recap.trim().length > 0);
    assert.ok(t.feedback.every((x) => x.trim().length > 0));
  }
});
test("The static homepage bars match the interactive lesson", () => {
  const svg = readFileSync(new URL("../docs/images/lesson.svg", import.meta.url), "utf8");
  assert.deepEqual(
    [...svg.matchAll(/<rect [^>]+height="(\d+)"/g)].map((m) => Number(m[1]) / 12),
    counts,
  );
});
