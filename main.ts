import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Why let the sun decide a vampire's schedule? SPF 5000 is a permission slip for daylight — brunch, beach, and boardwalk, no ashes required.";

const trimmed = LINE.trim();

if (trimmed.length < 1 || trimmed.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${trimmed.length}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE !== trimmed) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt differs from LINE");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("read-back verification failed: /output/entry.txt is not a single line");
}
