/**
 * ==========================================
 *  2 SUM
 * ==========================================
 *
 *  Given an array of integers and a target sum,
 *  determine if any two numbers add up to the target.
 *
 *  Input:  arr[] = {2, 6, 5, 8, 11}, target = 14
 *  Output: "yes"  (arr[1] + arr[3] = 14)
 */

// ─── Solution 1: Brute Force  O(n²) ─────────────────────
const bruteForce = (arr, target) => {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return "yes";
      }
    }
  }
  return "no";
};

// ─── Solution 2: Hash Map  O(n) ─────────────────────────
const hashMap = (arr, target) => {
  const seen = new Set();
  for (const num of arr) {
    if (seen.has(target - num)) return "yes";
    seen.add(num);
  }
  return "no";
};

// ─── Test Cases ──────────────────────────────────────────
module.exports = {
  solutions: {
    bruteForce,
    hashMap,
  },

  testCases: [
    {
      input: [[2, 6, 5, 8, 11], 14],
      expected: "yes",
      description: "target exists (6 + 8)",
    },
    {
      input: [[2, 6, 5, 8, 11], 15],
      expected: "no",
      description: "no pair sums to target",
    },
    {
      input: [[1, 2, 3, 4, 5], 9],
      expected: "yes",
      description: "last two elements (4 + 5)",
    },
    {
      input: [[1, 2, 3, 4, 5], 10],
      expected: "no",
      description: "max pair is 9, target is 10",
    },
    {
      input: [[3, 3], 6],
      expected: "yes",
      description: "duplicate elements",
    },
    {
      input: [[1], 2],
      expected: "no",
      description: "single element array",
    },
    {
      input: [[-1, -2, -3, -4, -5], -8],
      expected: "yes",
      description: "negative numbers (-3 + -5)",
    },
    {
      input: [[0, 0, 0], 0],
      expected: "yes",
      description: "zeros",
    },
  ],
};