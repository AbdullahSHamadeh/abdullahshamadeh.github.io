// Each count comes from one minute of the original synthetic EDA session.
// Only class totals are included. No student records or camera input.
export const topics = [
  {
    name: "Limits",
    counts: [9, 9, 10, 8, 9, 7, 8, 9, 9, 7, 8, 8, 8, 9, 9],
    example: 5,
    recap:
      "A limit asks what the output approaches. Take x + 2 near x = 4. At 3.99 and 4.01 the outputs are 5.99 and 6.01, so the limit is 6.",
    prompt:
      "Ask the class to estimate a limit using values on both sides of the point. Give everyone a moment to try it privately.",
    question: "As x approaches 2, what does x + 1 approach?",
    answers: ["1", "2", "3"],
    correct: 2,
    feedback: [
      "One is what you add to x. Try adding it to 1.99 and 2.01.",
      "The input approaches 2. What happens to the output when you add 1?",
      "For x = 1.99 and 2.01, the outputs are 2.99 and 3.01. Both approach 3.",
    ],
  },
  {
    name: "Derivatives",
    counts: [7, 9, 7, 5, 8, 6, 5, 8, 7, 8, 7, 8, 8, 7, 8],
    example: 18,
    recap:
      "The derivative gives the slope. For f(x) = x², the derivative is 2x. At x = 5, the curve has height 25 and slope 10.",
    prompt:
      "Pause on the graph of a curve. Ask everyone to work out the slope at one point before showing the next step.",
    question: "For f(x) = x², what is the slope at x = 3?",
    answers: ["3", "6", "9"],
    correct: 1,
    feedback: [
      "Three is the x-coordinate. First find the derivative of x², then substitute 3.",
      "The derivative is 2x. At x = 3, the slope is 2 × 3 = 6.",
      "Nine is the height of the curve at x = 3. The slope comes from the derivative, 2x.",
    ],
  },
  {
    name: "Proofs",
    counts: [6, 8, 5, 5, 6, 8, 7, 5, 7, 8, 8, 8, 7, 6, 5],
    example: 32,
    recap:
      "An integer is even if you can write it as 2 times another integer. For example, 4k + 2 = 2(2k + 1) is even for every integer k.",
    prompt:
      "Give pairs a minute to explain why two odd numbers always add up to an even number. Ask which step makes the proof work.",
    question: "If m and n are integers, which expression shows that (2m + 1) + (2n + 1) is even?",
    answers: ["2(m + n)", "2(m + n) + 1", "2(m + n + 1)"],
    correct: 2,
    feedback: [
      "Both odd numbers contribute a 1. Include their sum before factoring out 2.",
      "You kept one of the two added ones. What do they add up to?",
      "The sum is 2m + 2n + 2. Factoring out 2 leaves the integer m + n + 1.",
    ],
  },
];

export const counts = topics.flatMap((topic) => topic.counts);

export function moment(minute) {
  if (!Number.isInteger(minute) || minute < 0 || minute >= counts.length)
    throw new RangeError("Choose a minute from 0 to 44.");
  const topic = topics[Math.floor(minute / 15)];
  return { topic, count: counts[minute], clock: String(minute).padStart(2, "0") + ":00" };
}
