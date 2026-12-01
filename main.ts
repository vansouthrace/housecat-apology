import { mkdirSync, writeFileSync } from "node:fs";

// Sincerely Not Sorry: A Housecat's One-Line Apology
// One single sentence: the apology a housecat gives after knocking a full
// cup of coffee onto a keyboard, with no genuine regret anywhere in it.
const LINE =
  "I'm sorry about the coffee on your keyboard, but you left a full cup beside the one warm spot on your desk and I am, legally, a cat.";

// The gate accepts only UTF-8 text of 1 to 200 characters, not only
// whitespace, so refuse to write anything that would fail it.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
// One single sentence: exactly one sentence-terminating period, at the end.
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
