#!/usr/bin/env node

/**
 * Quickly scaffold a new DSA problem file.
 *
 * Usage:
 *   node new-problem.js <problem-name>
 *   npm run new -- <problem-name>
 *
 * Example:
 *   npm run new -- reverse-linked-list
 */

const fs = require("fs");
const path = require("path");

const name = process.argv[2];

if (!name) {
  console.log("\n  Usage:  npm run new -- <problem-name>\n");
  process.exit(1);
}

const fileName = name.endsWith(".js") ? name : `${name}.js`;
const filePath = path.join(__dirname, fileName);

if (fs.existsSync(filePath)) {
  console.log(`\n  ⚠️  File already exists: ${fileName}\n`);
  process.exit(1);
}

const titleCase = name
  .replace(/\.js$/, "")
  .replace(/-/g, " ")
  .replace(/\b\w/g, (c) => c.toUpperCase());

const template = `/**
 * ==========================================
 *  ${titleCase}
 * ==========================================
 *
 *  Problem description here...
 *
 *  Example:
 *    Input:  ...
 *    Output: ...
 */

// ─── Solution 1: Brute Force ────────────────────────────
const bruteForce = () => {
  // TODO: implement
};

// ─── Solution 2: Optimal ────────────────────────────────
// const optimal = () => {
//   // TODO: implement
// };

// ─── Test Cases ──────────────────────────────────────────
module.exports = {
  solutions: {
    bruteForce,
    // optimal,
  },

  testCases: [
    {
      input: [],           // spread as arguments to your function
      expected: undefined,  // what it should return
      description: "basic case",
    },
    // Add more test cases here...
  ],
};
`;

fs.writeFileSync(filePath, template);
console.log(`\n  ✅ Created: ${fileName}\n  📝 Open it, write your solution, then run:\n\n     node runner.js ${fileName}\n`);
