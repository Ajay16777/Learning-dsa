/**
 * ==========================================
 *  PATTERN 6 — Inverted Numbered Triangle
 * ==========================================
 *
 *  n = 5:
 *  1 2 3 4 5
 *  1 2 3 4
 *  1 2 3
 *  1 2
 *  1
 */
const { pattern6TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
  // TODO: implement
  for (i = n; i >= 1; i--) {
    const arr = [];
    for (let j = 1; j <= i; j++) {
      arr.push(j)
    }
    console.log(arr.join(' '))
  }
};


const oldsolution = (n) => {
  // TODO: implement
  let i = n;

  while (i > 0) {
    let raw = '1';
    for (let j = 2; j <= i; j++) {
      raw += ' '
      raw += j
    }
    console.log(raw)
    i--
  }
};

// ─── Export ──────────────────────────────────────────────
module.exports = {
  solutions: { solution },
  testCases: pattern6TestCases,
};
