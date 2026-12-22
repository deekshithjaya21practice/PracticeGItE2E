const assert = require("node:assert");

function frequency(str) {
  const freq = {};
  for (const ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
  }
  return freq;
}

assert.deepStrictEqual(frequency("java"), { j: 1, a: 2, v: 1 });
console.log("Frequency test passed");