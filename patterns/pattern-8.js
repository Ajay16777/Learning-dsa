/**
 * ==========================================
 *  PATTERN 8 — Inverted Pyramid (Star)
 * ==========================================
 *
 *  n = 4:
 *  * * * * * * *
 *   * * * * *
 *    * * *
 *     *
 */
const { pattern8TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
  for (let i = n - 1; i >= 0; i--) {
    const space = n - i - 1;
    const star = (2 * i) + 1;
    let row = '';

    for (let sp = 0; sp < space; sp++) {
      row += ' ';
    }

    for (let st = 0; st < star; st++) {
      row += '*'
      if (st != star - 1) row += ' ';
    }
    console.log(row)
  }
};

// ─── Export ──────────────────────────────────────────────
module.exports = {
  solutions: { solution },
  testCases: pattern8TestCases,
};
