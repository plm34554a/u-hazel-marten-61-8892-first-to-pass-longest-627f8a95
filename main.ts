// Longest palindromic substring length, one answer per input line.
//
// Grader contract: the only file in /input is <id>.in and the answers go to
// /output/<id>.out (stdin is closed, stdout is not the answer). When /input
// does not exist, the program falls back to reading stdin and writing stdout,
// which is handy for local runs and never triggers under the grader.
//
// Input lines are printable ASCII, each terminated by LF (the last one too).
// Characters compare exactly: case, spaces and punctuation all count, so
// "Abba" answers 2 ("bb") and " aba " answers 5. An empty line answers 0.
// The empty piece after the final LF is not a line.
//
// Algorithm: Manacher's algorithm in its odd/even radius form (d1/d2), which
// needs no sentinel characters -- important here, because lines may contain
// the usual ^, # and $ markers. It runs in O(n) per line over the raw bytes,
// so a 5,000-character line is trivial and 20,000 short lines stay fast.

import {
  chmodSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// Radius scratch space, grown on demand and reused across lines so that a
// file of many short lines does not allocate two arrays per line.
let oddRadius = new Int32Array(0);
let evenRadius = new Int32Array(0);

function ensureCapacity(n: number): void {
  if (oddRadius.length < n) {
    oddRadius = new Int32Array(n);
    evenRadius = new Int32Array(n);
  }
}

// Length of the longest palindromic substring of buf[start..end).
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  ensureCapacity(n);
  const d1 = oddRadius;
  const d2 = evenRadius;
  let best = 1;

  // Odd lengths: d1[i] = radius count of the palindrome centred at i,
  // so its length is 2 * d1[i] - 1.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  // Even lengths: d2[i] = radius of the palindrome centred between i-1 and i,
  // so its length is 2 * d2[i].
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

// One answer line per input line, in order, each ending in LF.
function solve(data: Buffer): string {
  if (data.length === 0) return "";
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Every grader line ends in LF, so lineStart === data.length here and the
  // piece after the final LF is not a line. A final line without LF (only
  // possible in the stdin fallback) still counts as a line.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }
  return answers.join("\n") + "\n";
}

function main(): void {
  const inputDir = process.env.INPUT_DIR ?? "/input";
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  if (existsSync(inputDir)) {
    const files = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
    mkdirSync(outputDir, { recursive: true });
    for (const file of files) {
      const data = readFileSync(join(inputDir, file));
      const outName = file.slice(0, -".in".length) + ".out";
      const outPath = join(outputDir, outName);
      writeFileSync(outPath, solve(data), { mode: 0o644 });
      // writeFileSync's mode is masked by the process umask; set it outright
      // so the answer file is always 0644 for whoever collects it.
      chmodSync(outPath, 0o644);
    }
    return;
  }
  // Local fallback: stdin -> stdout.
  const data = readFileSync(0);
  process.stdout.write(solve(data));
}

main();
