#!/usr/bin/env node

/**
 * DSA Test Runner
 * ================
 * A lightweight test runner for DSA problems.
 *
 * Usage:
 *   node runner.js <problem-file.js>
 *   npm test <problem-file.js>
 *
 * Each problem file should export:
 *   module.exports = {
 *     solutions: { name: fn, ... },   // one or more solution functions
 *     testCases: [
 *       { input: [...args], expected: value, description: "..." },
 *       ...
 *     ]
 *   }
 */

const path = require("path");
const { performance } = require("perf_hooks");

// ─── Colors ──────────────────────────────────────────────
const c = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m",
  bgRed: "\x1b[41m",
  bgGreen: "\x1b[42m",
  bgYellow: "\x1b[43m",
  bgBlue: "\x1b[44m",
};

// ─── Symbols ─────────────────────────────────────────────
const SYM = {
  pass: "✅",
  fail: "❌",
  warn: "⚠️ ",
  arrow: "→",
  bullet: "•",
  line: "─",
  corner: "╭",
  cornerEnd: "╰",
  pipe: "│",
};

// ─── Deep Equality Check ─────────────────────────────────
function deepEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (typeof a !== typeof b) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((val, i) => deepEqual(val, b[i]));
  }

  if (typeof a === "object" && typeof b === "object") {
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    if (!deepEqual(keysA, keysB)) return false;
    return keysA.every((key) => deepEqual(a[key], b[key]));
  }

  return false;
}

// ─── Sort-insensitive array comparison ───────────────────
function deepEqualUnordered(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return deepEqual(a, b);
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort((x, y) => JSON.stringify(x) > JSON.stringify(y) ? 1 : -1);
  const sortedB = [...b].sort((x, y) => JSON.stringify(x) > JSON.stringify(y) ? 1 : -1);
  return deepEqual(sortedA, sortedB);
}

// ─── Pretty Print Value ──────────────────────────────────
function pp(val) {
  if (val === undefined) return `${c.dim}undefined${c.reset}`;
  if (val === null) return `${c.dim}null${c.reset}`;
  if (typeof val === "string") return `${c.yellow}"${val}"${c.reset}`;
  if (typeof val === "number") return `${c.cyan}${val}${c.reset}`;
  if (typeof val === "boolean") return `${c.magenta}${val}${c.reset}`;
  if (Array.isArray(val)) return `${c.white}[${val.map(pp).join(", ")}]${c.reset}`;
  if (typeof val === "object") return `${c.white}${JSON.stringify(val)}${c.reset}`;
  return String(val);
}

// ─── Format Time ─────────────────────────────────────────
function formatTime(ms) {
  if (ms < 1) return `${c.dim}${(ms * 1000).toFixed(0)}µs${c.reset}`;
  if (ms < 1000) return `${c.dim}${ms.toFixed(2)}ms${c.reset}`;
  return `${c.yellow}${(ms / 1000).toFixed(2)}s${c.reset}`;
}

// ─── Run Tests ───────────────────────────────────────────
function runTests(problemFile) {
  const absolutePath = path.resolve(problemFile);
  let problem;

  try {
    problem = require(absolutePath);
  } catch (err) {
    console.error(`\n${SYM.fail} ${c.red}Failed to load: ${problemFile}${c.reset}`);
    console.error(`   ${c.dim}${err.message}${c.reset}\n`);
    process.exit(1);
  }

  const { solutions, testCases } = problem;

  if (!solutions || typeof solutions !== "object") {
    console.error(`\n${SYM.fail} ${c.red}No solutions exported. Export a "solutions" object.${c.reset}\n`);
    process.exit(1);
  }

  if (!testCases || !Array.isArray(testCases) || testCases.length === 0) {
    console.error(`\n${SYM.fail} ${c.red}No test cases found. Export a "testCases" array.${c.reset}\n`);
    process.exit(1);
  }

  const solutionEntries = Object.entries(solutions);
  const fileName = path.basename(problemFile, ".js");

  // Header
  const headerLine = SYM.line.repeat(50);
  console.log(`\n${c.blue}${headerLine}${c.reset}`);
  console.log(`${c.bold}${c.white}  🧩  ${fileName.toUpperCase().replace(/-/g, " ")}${c.reset}`);
  console.log(`${c.blue}${headerLine}${c.reset}`);
  console.log(`${c.dim}  ${solutionEntries.length} solution(s) × ${testCases.length} test case(s)${c.reset}\n`);

  let totalPass = 0;
  let totalFail = 0;

  for (const [solName, solFn] of solutionEntries) {
    console.log(`${c.bold}${c.cyan}  ▸ ${solName}${c.reset}`);
    console.log(`${c.dim}  ${"─".repeat(46)}${c.reset}`);

    let solPass = 0;
    let solFail = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const { input, expected, description, unordered } = tc;
      const label = description || `Test #${i + 1}`;

      // Deep clone input to avoid mutation issues
      const clonedInput = JSON.parse(JSON.stringify(input));

      let result;
      let error = null;

      // Capture console.log output (for pattern problems that print instead of return)
      const logLines = [];
      const originalLog = console.log;
      console.log = (...args) => logLines.push(args.join(" "));

      const t0 = performance.now();

      try {
        result = solFn(...clonedInput);
      } catch (err) {
        error = err;
      }

      // Restore console.log
      console.log = originalLog;

      // If function returned undefined but printed something, use the printed output
      if (result === undefined && logLines.length > 0) {
        result = logLines.join("\n");
      }

      const elapsed = performance.now() - t0;

      const passed = error
        ? false
        : unordered
        ? deepEqualUnordered(result, expected)
        : deepEqual(result, expected);

      if (passed) {
        solPass++;
        totalPass++;
        console.log(
          `  ${SYM.pass} ${c.green}${label}${c.reset}  ${formatTime(elapsed)}`
        );
      } else {
        solFail++;
        totalFail++;
        console.log(`  ${SYM.fail} ${c.red}${label}${c.reset}  ${formatTime(elapsed)}`);
        console.log(`     ${c.dim}Input:${c.reset}    ${pp(input)}`);
        if (error) {
          console.log(`     ${c.dim}Error:${c.reset}    ${c.red}${error.message}${c.reset}`);
        } else {
          console.log(`     ${c.dim}Expected:${c.reset} ${pp(expected)}`);
          console.log(`     ${c.dim}Got:${c.reset}      ${pp(result)}`);
        }
      }
    }

    const status = solFail === 0 ? `${c.green}ALL PASSED` : `${c.red}${solFail} FAILED`;
    console.log(`\n  ${c.dim}${solName}: ${solPass}/${solPass + solFail}${c.reset} ${status}${c.reset}\n`);
  }

  // Summary
  const total = totalPass + totalFail;
  console.log(`${c.blue}${headerLine}${c.reset}`);
  if (totalFail === 0) {
    console.log(`  ${SYM.pass} ${c.bold}${c.green} ALL ${total} TESTS PASSED ${c.reset}`);
  } else {
    console.log(
      `  ${c.bold}${c.green}${totalPass} passed${c.reset}  ${c.bold}${c.red}${totalFail} failed${c.reset}  ${c.dim}of ${total} total${c.reset}`
    );
  }
  console.log(`${c.blue}${headerLine}${c.reset}\n`);

  process.exit(totalFail > 0 ? 1 : 0);
}

// ─── Entry Point ─────────────────────────────────────────
const file = process.argv[2];

if (!file) {
  console.log(`
${c.bold}${c.cyan}  DSA Test Runner${c.reset}
${c.dim}  ─────────────────${c.reset}

  ${c.bold}Usage:${c.reset}
    node runner.js ${c.yellow}<problem-file.js>${c.reset}
    npm test -- ${c.yellow}<problem-file.js>${c.reset}

  ${c.bold}Example:${c.reset}
    node runner.js 2-sum.js

  ${c.bold}Problem file format:${c.reset}
    module.exports = {
      solutions: {
        bruteForce: (arr, target) => { ... },
        optimal: (arr, target) => { ... },
      },
      testCases: [
        {
          input: [[2, 6, 5, 8, 11], 14],
          expected: "yes",
          description: "basic case - target exists",
        },
      ],
    };
`);
  process.exit(0);
}

runTests(file);
