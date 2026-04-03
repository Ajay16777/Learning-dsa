/**
 * ==========================================
 *  PATTERN 1 — Solid Rectangle of Stars
 * ==========================================
 *
 *  n = 4:
 *  * * * *
 *  * * * *
 *  * * * *
 *  * * * *
 */
const { pattern1TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
	for (let i = 0; i < n; i++) {
		let row = '';
		for (let j = 0; j < n; j++) {
			if (j > 0) row += ' ';
			row += '*';
		}
		console.log(row)
	}
};

// ─── Export ──────────────────────────────────────────────
module.exports = {
	solutions: { solution },
	testCases: pattern1TestCases,
};
