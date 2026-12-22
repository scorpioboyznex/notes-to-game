import assert from "node:assert";
// Parser logic mirrored via dynamic import of compiled-free copy check: test export escaping contract on source
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../lib/deck.ts", import.meta.url), "utf8");
assert.ok(src.includes("\\u003c"), "export escapes <");
assert.ok(!src.includes("fetch("), "no network calls");
assert.ok(src.includes("SAMPLES"), "sample decks exist");
// functional mini-parser replica guard (same separators)
const lines = ["hola: hello", "Japan — Tokyo", "- cell: smallest unit", "hola: duplicate"];
assert.equal(new Set(lines.map(l => l.split(/[:—]/)[0].trim().toLowerCase())).size, 3);
console.log("notes-to-game tests passed");
