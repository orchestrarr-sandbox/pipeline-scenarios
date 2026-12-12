
// seeded generator (mulberry32) so every run draws the same value
const assert = require("assert");
let s = 42; s = (s + 0x6d2b79f5) | 0;
let t = Math.imul(s ^ (s >>> 15), 1 | s);
t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
const value = Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * 3);
assert.notStrictEqual(value, 0, "the draw came out at 0");
console.log("ok", value);
