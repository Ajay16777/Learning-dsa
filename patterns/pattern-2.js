/**
 * ==========================================
 *  PATTERN 2 — Right-Angled Triangle (Stars)
 * ==========================================
 *
 *  n = 5:
 *  *
 *  * *
 *  * * *
 *  * * * *
 *  * * * * *
 */
const { pattern2TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
	for (let i = 0; i < n; i++) {
		let row = '';
		for (let j = 0; j <= i; j++) {
			if (j > 0) row += ' ';
			row += '*'
		}
		console.log(row);
	}

};

// ─── Export ──────────────────────────────────────────────
module.exports = {
	solutions: { solution },
	testCases: pattern2TestCases,
};
