// Deterministic: a fixed value, no random or time dependence
const assert = require("assert");
const value = 1 + (7 % 2);
assert.notStrictEqual(value, 0, "the draw came out at 0");
console.log("ok", value);
