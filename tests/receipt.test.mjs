import test from "node:test";
import assert from "node:assert/strict";
import { parseAmount } from "../docs/receipt.mjs";
test("The three displayed totals keep an unreadable value separate from zero", () => {
  assert.equal(parseAmount("AED 28.50"), 28.5);
  assert.equal(parseAmount("1?5.00"), null);
  assert.equal(parseAmount("0.00"), 0);
});
test("Grouped amounts have consistent thousands separators", () => {
  assert.equal(parseAmount("USD 1,000.10"), 1000.1);
  assert.equal(parseAmount("1,00.10"), null);
  assert.equal(parseAmount("$49.99"), 49.99);
});
test("Unusable totals do not become a price", () => {
  for (const amount of ["", "NaN", "1.2.3", "1.566", "9".repeat(400), "3,75", null, true])
    assert.equal(parseAmount(amount), null);
});
