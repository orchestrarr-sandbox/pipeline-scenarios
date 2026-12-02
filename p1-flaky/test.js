// Deterministic: a seeded generator (mulberry32) replaces Math.random
const assert = require("assert");
function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = rng(42);
for (let i = 0; i < 100; i++) {
  const value = Math.floor(random() * 3);
  assert.ok(value >= 0 && value < 3, "draw out of range");
}
console.log("ok");
