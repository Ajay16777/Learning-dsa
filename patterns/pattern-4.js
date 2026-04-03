/**
 * ==========================================
 *  PATTERN 4 — Right-Angled Row-Number Triangle
 * ==========================================
 *
 *  n = 5:
 *  1
 *  2 2
 *  3 3 3
 *  4 4 4 4
 *  5 5 5 5 5
 */
const { pattern4TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
  // TODO: implement
  for (let i = 0; i < n; i++) {
    let row = '';
    for (let j = 0; j <= i; j++) {
      if (j > 0) row += ' ';
      row += i + 1
    }
    console.log(row)
  }
};

// ─── Export ──────────────────────────────────────────────
module.exports = {
  solutions: { solution },
  testCases: pattern4TestCases,
};
