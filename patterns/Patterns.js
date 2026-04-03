/**
* ==========================================
*  STRIVER'S MUST-DO PATTERN PROBLEMS
* ==========================================
*
*  All 22 pattern problems from Striver's A2Z DSA sheet.
*  Each pattern function receives (n) and returns the
*  printed output as a single string (rows joined by "\n").
*
*  Convention used throughout:
*    - Input:    n  (positive integer, number of rows)
*    - Output:   string (the full printed grid, rows separated by "\n")
*/

// ─── Test Cases ──────────────────────────────────────────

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
const pattern1TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: single star",
    },
    {
        input: [2],
        expected: "* *\n* *",
        description: "n=2: 2×2 solid rectangle",
    },
    {
        input: [4],
        expected: "* * * *\n* * * *\n* * * *\n* * * *",
        description: "n=4: 4×4 solid rectangle",
    },
    {
        input: [5],
        expected: "* * * * *\n* * * * *\n* * * * *\n* * * * *\n* * * * *",
        description: "n=5: 5×5 solid rectangle",
    },
];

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
const pattern2TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: single row",
    },
    {
        input: [3],
        expected: "*\n* *\n* * *",
        description: "n=3: right-angled triangle with 3 rows",
    },
    {
        input: [5],
        expected: "*\n* *\n* * *\n* * * *\n* * * * *",
        description: "n=5: right-angled triangle with 5 rows",
    },
    {
        input: [6],
        expected: "*\n* *\n* * *\n* * * *\n* * * * *\n* * * * * *",
        description: "n=6: right-angled triangle with 6 rows",
    },
];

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
const pattern3TestCases = [
    {
        input: [1],
        expected: "1",
        description: "n=1: single number",
    },
    {
        input: [3],
        expected: "1\n1 2\n1 2 3",
        description: "n=3: number triangle 3 rows",
    },
    {
        input: [5],
        expected: "1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5",
        description: "n=5: number triangle 5 rows",
    },
    {
        input: [6],
        expected: "1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5\n1 2 3 4 5 6",
        description: "n=6: number triangle 6 rows",
    },
];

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
const pattern4TestCases = [
    {
        input: [1],
        expected: "1",
        description: "n=1: single row",
    },
    {
        input: [3],
        expected: "1\n2 2\n3 3 3",
        description: "n=3: row-number triangle",
    },
    {
        input: [5],
        expected: "1\n2 2\n3 3 3\n4 4 4 4\n5 5 5 5 5",
        description: "n=5: row-number triangle",
    },
    {
        input: [6],
        expected: "1\n2 2\n3 3 3\n4 4 4 4\n5 5 5 5 5\n6 6 6 6 6 6",
        description: "n=6: row-number triangle",
    },
];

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
const pattern5TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: single star",
    },
    {
        input: [3],
        expected: "* * *\n* *\n*",
        description: "n=3: inverted triangle 3 rows",
    },
    {
        input: [5],
        expected: "* * * * *\n* * * *\n* * *\n* *\n*",
        description: "n=5: inverted triangle 5 rows",
    },
    {
        input: [6],
        expected: "* * * * * *\n* * * * *\n* * * *\n* * *\n* *\n*",
        description: "n=6: inverted triangle 6 rows",
    },
];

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
const pattern6TestCases = [
    {
        input: [1],
        expected: "1",
        description: "n=1: single number",
    },
    {
        input: [3],
        expected: "1 2 3\n1 2\n1",
        description: "n=3: inverted number triangle",
    },
    {
        input: [5],
        expected: "1 2 3 4 5\n1 2 3 4\n1 2 3\n1 2\n1",
        description: "n=5: inverted number triangle",
    },
    {
        input: [6],
        expected: "1 2 3 4 5 6\n1 2 3 4 5\n1 2 3 4\n1 2 3\n1 2\n1",
        description: "n=6: inverted number triangle",
    },
];

/**
 * ==========================================
 *  PATTERN 7 — Pyramid (Star)
 * ==========================================
 *
 *  n = 4:
 *     *
 *    * * *
 *   * * * * *
 *  * * * * * * *
 */
const pattern7TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: apex only",
    },
    {
        input: [3],
        expected: "  *\n * * *\n* * * * *",
        description: "n=3: 3-row pyramid",
    },
    {
        input: [4],
        expected: "   *\n  * * *\n * * * * *\n* * * * * * *",
        description: "n=4: 4-row pyramid",
    },
    {
        input: [5],
        expected: "    *\n   * * *\n  * * * * *\n * * * * * * *\n* * * * * * * * *",
        description: "n=5: 5-row pyramid",
    },
];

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
const pattern8TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: single star",
    },
    {
        input: [3],
        expected: "* * * * *\n * * *\n  *",
        description: "n=3: 3-row inverted pyramid",
    },
    {
        input: [4],
        expected: "* * * * * * *\n * * * * *\n  * * *\n   *",
        description: "n=4: 4-row inverted pyramid",
    },
    {
        input: [5],
        expected: "* * * * * * * * *\n * * * * * * *\n  * * * * *\n   * * *\n    *",
        description: "n=5: 5-row inverted pyramid",
    },
];

/**
 * ==========================================
 *  PATTERN 9 — Diamond (Star)
 * ==========================================
 *
 *  n = 4:
 *     *
 *    * * *
 *   * * * * *
 *  * * * * * * *
 *  * * * * * * *
 *   * * * * *
 *    * * *
 *     *
 */
const pattern9TestCases = [
    {
        input: [1],
        expected: "*\n*",
        description: "n=1: 2-row diamond",
    },
    {
        input: [3],
        expected: "  *\n * * *\n* * * * *\n* * * * *\n * * *\n  *",
        description: "n=3: 6-row diamond",
    },
    {
        input: [4],
        expected:
            "   *\n  * * *\n * * * * *\n* * * * * * *\n* * * * * * *\n * * * * *\n  * * *\n   *",
        description: "n=4: 8-row diamond",
    },
];

/**
 * ==========================================
 *  PATTERN 10 — Half Diamond (Star)
 * ==========================================
 *
 *  n = 4:
 *  *
 *  * *
 *  * * *
 *  * * * *
 *  * * *
 *  * *
 *  *
 */
const pattern10TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: just the peak, no mirroring",
    },
    {
        input: [3],
        expected: "*\n* *\n* * *\n* *\n*",
        description: "n=3: 5-row half-diamond",
    },
    {
        input: [4],
        expected: "*\n* *\n* * *\n* * * *\n* * *\n* *\n*",
        description: "n=4: 7-row half-diamond",
    },
    {
        input: [5],
        expected: "*\n* *\n* * *\n* * * *\n* * * * *\n* * * *\n* * *\n* *\n*",
        description: "n=5: 9-row half-diamond",
    },
];

/**
 * ==========================================
 *  PATTERN 11 — Binary Triangle
 * ==========================================
 *
 *  n = 5:
 *  1
 *  0 1
 *  1 0 1
 *  0 1 0 1
 *  1 0 1 0 1
 */
const pattern11TestCases = [
    {
        input: [1],
        expected: "1",
        description: "n=1: single 1",
    },
    {
        input: [3],
        expected: "1\n0 1\n1 0 1",
        description: "n=3: binary triangle",
    },
    {
        input: [5],
        expected: "1\n0 1\n1 0 1\n0 1 0 1\n1 0 1 0 1",
        description: "n=5: binary triangle",
    },
    {
        input: [6],
        expected: "1\n0 1\n1 0 1\n0 1 0 1\n1 0 1 0 1\n0 1 0 1 0 1",
        description: "n=6: binary triangle, last row starts with 0",
    },
];

/**
 * ==========================================
 *  PATTERN 12 — Number Crown / Sandglass
 * ==========================================
 *
 *  n = 3:
 *  1         1
 *  1 2     2 1
 *  1 2 3 3 2 1
 */
const pattern12TestCases = [
    {
        input: [1],
        expected: "1 1",
        description: "n=1: single mirrored 1",
    },
    {
        input: [2],
        expected: "1   1\n1 2 2 1",
        description: "n=2: 2-row number crown",
    },
    {
        input: [3],
        expected: "1     1\n1 2   2 1\n1 2 3 3 2 1",
        description: "n=3: 3-row number crown",
    },
];

/**
 * ==========================================
 *  PATTERN 13 — Incremental Number Triangle
 * ==========================================
 *
 *  n = 4:
 *  1
 *  2 3
 *  4 5 6
 *  7 8 9 10
 */
const pattern13TestCases = [
    {
        input: [1],
        expected: "1",
        description: "n=1: single element",
    },
    {
        input: [3],
        expected: "1\n2 3\n4 5 6",
        description: "n=3: 3-row incremental triangle",
    },
    {
        input: [4],
        expected: "1\n2 3\n4 5 6\n7 8 9 10",
        description: "n=4: ends at 10",
    },
    {
        input: [5],
        expected: "1\n2 3\n4 5 6\n7 8 9 10\n11 12 13 14 15",
        description: "n=5: ends at 15",
    },
];

/**
 * ==========================================
 *  PATTERN 14 — Alphabet Triangle (Increasing)
 * ==========================================
 *
 *  n = 5:
 *  A
 *  A B
 *  A B C
 *  A B C D
 *  A B C D E
 */
const pattern14TestCases = [
    {
        input: [1],
        expected: "A",
        description: "n=1: just A",
    },
    {
        input: [3],
        expected: "A\nA B\nA B C",
        description: "n=3: alphabet triangle 3 rows",
    },
    {
        input: [5],
        expected: "A\nA B\nA B C\nA B C D\nA B C D E",
        description: "n=5: alphabet triangle 5 rows",
    },
    {
        input: [6],
        expected: "A\nA B\nA B C\nA B C D\nA B C D E\nA B C D E F",
        description: "n=6: alphabet triangle 6 rows",
    },
];

/**
 * ==========================================
 *  PATTERN 15 — Inverted Alphabet Triangle
 * ==========================================
 *
 *  n = 5:
 *  A B C D E
 *  A B C D
 *  A B C
 *  A B
 *  A
 */
const pattern15TestCases = [
    {
        input: [1],
        expected: "A",
        description: "n=1: just A",
    },
    {
        input: [3],
        expected: "A B C\nA B\nA",
        description: "n=3: inverted alphabet triangle",
    },
    {
        input: [5],
        expected: "A B C D E\nA B C D\nA B C\nA B\nA",
        description: "n=5: inverted alphabet triangle",
    },
    {
        input: [6],
        expected: "A B C D E F\nA B C D E\nA B C D\nA B C\nA B\nA",
        description: "n=6: inverted alphabet triangle",
    },
];

/**
 * ==========================================
 *  PATTERN 16 — Alphabet Pyramid
 * ==========================================
 *
 *  n = 4:
 *  A
 *  B B
 *  C C C
 *  D D D D
 */
const pattern16TestCases = [
    {
        input: [1],
        expected: "A",
        description: "n=1: just A",
    },
    {
        input: [3],
        expected: "A\nB B\nC C C",
        description: "n=3: alphabet pyramid",
    },
    {
        input: [4],
        expected: "A\nB B\nC C C\nD D D D",
        description: "n=4: alphabet pyramid",
    },
    {
        input: [5],
        expected: "A\nB B\nC C C\nD D D D\nE E E E E",
        description: "n=5: alphabet pyramid",
    },
];

/**
 * ==========================================
 *  PATTERN 17 — Alphabet Equilateral Triangle (Pyramid)
 * ==========================================
 *
 *  n = 5:
 *      A
 *     A B A
 *    A B C B A
 *   A B C D C B A
 *  A B C D E D C B A
 */
const pattern17TestCases = [
    {
        input: [1],
        expected: "A",
        description: "n=1: apex A",
    },
    {
        input: [3],
        expected: "  A\n A B A\nA B C B A",
        description: "n=3: 3-row alpha pyramid",
    },
    {
        input: [5],
        expected:
            "    A\n   A B A\n  A B C B A\n A B C D C B A\nA B C D E D C B A",
        description: "n=5: 5-row alpha pyramid",
    },
];

/**
 * ==========================================
 *  PATTERN 18 — Half Alphabet Diamond
 * ==========================================
 *
 *  n = 5:
 *  E
 *  D E
 *  C D E
 *  B C D E
 *  A B C D E
 *  B C D E
 *  C D E
 *  D E
 *  E
 */
const pattern18TestCases = [
    {
        input: [1],
        expected: "A",
        description: "n=1: single A",
    },
    {
        input: [3],
        expected: "C\nB C\nA B C\nB C\nC",
        description: "n=3: half alphabet diamond",
    },
    {
        input: [5],
        expected: "E\nD E\nC D E\nB C D E\nA B C D E\nB C D E\nC D E\nD E\nE",
        description: "n=5: half alphabet diamond",
    },
];

/**
 * ==========================================
 *  PATTERN 19 — Symmetric Void / Butterfly (Stars)
 * ==========================================
 *
 *  n = 4:
 *  *      *
 *  * *  * *
 *  * * ** *
 *  * * ** *
 *  * *  * *
 *  *      *
 */
const pattern19TestCases = [
    {
        input: [2],
        expected: "*  *\n****\n****\n*  *",
        description: "n=2: 4-row butterfly",
    },
    {
        input: [3],
        expected: "*    *\n* *  * *\n* * ** * *\n* * ** * *\n* *  * *\n*    *",
        description: "n=3: 6-row butterfly",
    },
    {
        input: [4],
        expected:
            "*      *\n* *  * *\n* * ** *\n* * ** *\n* *  * *\n*      *",
        description: "n=4: 8-row butterfly (note: inner gap shrinks per row)",
    },
];

/**
 * ==========================================
 *  PATTERN 20 — Solid Rhombus (Stars)
 * ==========================================
 *
 *  n = 4:
 *     * * * *
 *    * * * *
 *   * * * *
 *  * * * *
 */
const pattern20TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: single star no indent",
    },
    {
        input: [3],
        expected: "  * * *\n * * *\n* * *",
        description: "n=3: 3-row solid rhombus",
    },
    {
        input: [4],
        expected: "   * * * *\n  * * * *\n * * * *\n* * * *",
        description: "n=4: 4-row solid rhombus",
    },
    {
        input: [5],
        expected: "    * * * * *\n   * * * * *\n  * * * * *\n * * * * *\n* * * * *",
        description: "n=5: 5-row solid rhombus",
    },
];

/**
 * ==========================================
 *  PATTERN 21 — Number Pyramid (Palindrome)
 * ==========================================
 *
 *  n = 3:
 *    1
 *   212
 *  32123
 */
const pattern21TestCases = [
    {
        input: [1],
        expected: "1",
        description: "n=1: just 1",
    },
    {
        input: [3],
        expected: "  1\n 212\n32123",
        description: "n=3: 3-row palindrome pyramid",
    },
    {
        input: [4],
        expected: "   1\n  212\n 32123\n4321234",
        description: "n=4: 4-row palindrome pyramid",
    },
    {
        input: [5],
        expected: "    1\n   212\n  32123\n 4321234\n543212345",
        description: "n=5: 5-row palindrome pyramid",
    },
];

/**
 * ==========================================
 *  PATTERN 22 — Hollow Rectangle (Stars)
 * ==========================================
 *
 *  n = 4:
 *  * * * *
 *  *     *
 *  *     *
 *  * * * *
 */
const pattern22TestCases = [
    {
        input: [1],
        expected: "*",
        description: "n=1: single star",
    },
    {
        input: [2],
        expected: "* *\n* *",
        description: "n=2: hollow rectangle collapses to solid 2×2",
    },
    {
        input: [4],
        expected: "* * * *\n*     *\n*     *\n* * * *",
        description: "n=4: hollow rectangle with inner void",
    },
    {
        input: [5],
        expected: "* * * * *\n*       *\n*       *\n*       *\n* * * * *",
        description: "n=5: hollow rectangle",
    },
    {
        input: [6],
        expected:
            "* * * * * *\n*         *\n*         *\n*         *\n*         *\n* * * * * *",
        description: "n=6: hollow rectangle",
    },
];

// ─── Export ──────────────────────────────────────────────
module.exports = {
    pattern1TestCases,
    pattern2TestCases,
    pattern3TestCases,
    pattern4TestCases,
    pattern5TestCases,
    pattern6TestCases,
    pattern7TestCases,
    pattern8TestCases,
    pattern9TestCases,
    pattern10TestCases,
    pattern11TestCases,
    pattern12TestCases,
    pattern13TestCases,
    pattern14TestCases,
    pattern15TestCases,
    pattern16TestCases,
    pattern17TestCases,
    pattern18TestCases,
    pattern19TestCases,
    pattern20TestCases,
    pattern21TestCases,
    pattern22TestCases,
};