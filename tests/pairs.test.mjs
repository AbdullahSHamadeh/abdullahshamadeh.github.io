import test from "node:test";
import assert from "node:assert/strict";
import { examples, describe } from "../docs/pairs.mjs";
test("All six orders preserve two warnings and two recoveries", () => {
  assert.equal(new Set(examples).size, 6);
  for (const sequence of examples) assert.equal([...sequence].sort().join(""), "RRWW");
});
test("Pairs count overlapping events in order", () => {
  assert.deepEqual(describe("RWRW").pairs, ["RW", "WR", "RW"]);
  assert.deepEqual(describe("RRWW").pairs, ["RR", "RW", "WW"]);
});
test("Equal counts can produce one, two or three switches", () => {
  assert.deepEqual(
    examples.map((s) => describe(s).changes),
    [1, 2, 3, 3, 1, 2],
  );
  assert.notEqual(describe("WRWR").explanation, describe("RWRW").explanation);
});
