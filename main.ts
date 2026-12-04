// The Headline From Crypto's Last Day — make.fun bounty entry.
//
// Writes ONE newspaper headline from crypto's last day to /output/entry.txt,
// byte-exact, no trailing newline. Gate: 1-200 UTF-8 chars, not only whitespace.
// Headline style: front-page obituary, dark humor, crypto-native punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "CRYPTO, 17, DIES SUDDENLY; FAMILY ASKS THAT IN LIEU OF FLOWERS, YOU HODL";

const bytes = Buffer.from(entry, "utf8");
if (bytes.length < 1 || bytes.length > 200) {
  throw new Error(`entry is ${bytes.length} bytes, must be 1-200 UTF-8 chars`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
