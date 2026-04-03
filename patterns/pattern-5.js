/**
 * ==========================================
 *  PATTERN 5 — Inverted Right-Angled Triangle (Stars)
 * ==========================================
 *
 *  n = 5:
 *  * * * * *
 *  * * * *
 *  * * *
 *  * *
 *  *
 */
const { pattern5TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
  // TODO: implement
  let i = n;
  while (i > 0) {
    let raw = '*';
    for (let j = 1; j < i; j++) {
      raw += ' *'
    }
    console.log(raw);
    i--
  }
};

// ─── Export ──────────────────────────────────────────────
module.exports = {
  solutions: { solution },
  testCases: pattern5TestCases,
};
