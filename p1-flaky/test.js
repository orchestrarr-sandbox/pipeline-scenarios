// The value is fixed (seeded) so the test is deterministic
const assert = require("assert");
function seeded(seed) { // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const value = Math.floor(seeded(42)() * 3);
assert.notStrictEqual(value, 0, "the draw came out at 0");
console.log("ok", value);
