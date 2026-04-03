/**
 * ==========================================
 *  PATTERN 3 — Right-Angled Number Triangle
 * ==========================================
 *
 *  n = 5:
 *  1
 *  1 2
 *  1 2 3
 *  1 2 3 4
 *  1 2 3 4 5
 */
const { pattern3TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
	for (let i = 0; i < n; i++) {
		let row = '';
		for (let j = 0; j <= i; j++) {
			if (j > 0) row += ' ';
			row += j + 1
		}
		console.log(row)
	}
};

// ─── Export ──────────────────────────────────────────────
module.exports = {
	solutions: { solution },
	testCases: pattern3TestCases,
};
