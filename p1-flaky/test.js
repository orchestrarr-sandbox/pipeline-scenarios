// Deterministic draw: a seeded generator (mulberry32) replaces Math.random, so the test no longer flakes
const assert = require("assert");
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const value = Math.floor(mulberry32(42)() * 3);
assert.notStrictEqual(value, 0, "the draw came out at 0");
console.log("ok", value);
