import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// BTC call for tomorrow, 9 December 2026, written on the morning of 8
// December with BTC near $47,800 — up off Saturday's $40,800 washout low,
// weekly close $46,390. One direction, one target, one named catalyst, one
// exact invalidation level. No hedge, no second call bolted on.
const ENTRY =
  "Bitcoin pushes toward $50,000 tomorrow as shorts keep covering after Saturday's $40,800 washout, with the fading quantum scare — eased by the Anthropic and OpenAI statement — as the spark. The call is dead on a daily close below $45,000.";

const MIN_CHARS = 1;
const MAX_CHARS = 400;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  if (!existsSync("/output")) {
    mkdirSync("/output", { recursive: true });
  }
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(ENTRY);
}

main();
