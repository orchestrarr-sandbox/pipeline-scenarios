// Works on every node of the matrix (structuredClone only exists from Node 17)
const assert = require("assert");
const source = { a: [1, 2, 3] };
const copy = JSON.parse(JSON.stringify(source));
assert.deepStrictEqual(copy, { a: [1, 2, 3] });
assert.notStrictEqual(copy.a, source.a);
console.log("ok on", process.version);
