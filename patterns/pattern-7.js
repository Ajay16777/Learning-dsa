/**
 * ==========================================
 *  PATTERN 7 — Pyramid (Star)
 * ==========================================
 *
 *  n = 4:
 *       *
 *     * * *
 *    * * * * *
 *  * * * * * * *
 */
const { pattern7TestCases } = require("./Patterns");

// ─── Your Solution ──────────────────────────────────────
const solution = (n) => {
	// TODO: implement
	for (let i = 0; i < n; i++) {
		const space = n - i - 1;
		const star = (2 * i) + 1;
		let row = '';

		for (let s1 = 0; s1 < space; s1++) {
			row += ' ';
		}
		for (let s3 = 0; s3 < star; s3++) {
			row += '*';
			if (s3 != star - 1) row += ' ';
		}
		// for (let s2 = 0; s2 < space; s2++) {
		// 	row += ' ';
		// }

		console.log(row)
	}
};



/**
 * Importet notes: Need to find out how many stars and spaces we need in each row
 * 
 * here we can use this formula 
 * 		const space = n - i - 1;
		const star = (2 * i) + 1;



		and first we put spaces and then stars we dont need to put any orther spacs after stars becuse that plces wil be empty alredy
 */
// ─── Export ──────────────────────────────────────────────
module.exports = {
	solutions: { solution },
	testCases: pattern7TestCases,
};






/**
 * 
 * 
 *        *
 *.     * * * 
 *    * * * * * 
 *  * * * * * * *
 */