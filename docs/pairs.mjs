// The six possible arrangements of two recoveries and two warnings.
export const examples = ["RRWW", "RWWR", "WRWR", "RWRW", "WWRR", "WRRW"];
export function describe(sequence) {
  const pairs = [...sequence.slice(1)].map((event, i) => sequence[i] + event);
  const changes = pairs.filter(([a, b]) => a !== b).length;
  let explanation;
  if (sequence === "RWRW")
    explanation = "This order matches the reference. Both sequences have two RW pairs and one WR pair.";
  else if (changes === 3)
    explanation = "Both switch three times. Starting with a warning reverses which pair occurs twice.";
  else if (changes === 2)
    explanation =
      "The simulation switches twice. The two " +
      (sequence[1] === "R" ? "recoveries" : "warnings") +
      " in the middle form a pair the reference never has.";
  else explanation = "The reference switches event type three times. The simulation switches just once.";
  return { pairs, changes, explanation };
}
