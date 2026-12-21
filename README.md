# First to Pass: Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/plm34554a/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/plm34554a/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 program that, for each input line, writes the length of the longest
palindromic substring in that line — one integer per line, in order.

Characters compare exactly as written: letter case counts (`Abba` → `2`, from
`bb`), and spaces and punctuation are ordinary characters (` aba ` → `5`,
`A man, a plan, a canal: Panama` → `3`). An empty line answers `0`. A
substring is a run of consecutive characters, not a subsequence.

## How it works

Manacher's algorithm in its odd/even radius form (`d1`/`d2`), which needs no
sentinel characters — important because input lines may themselves contain
the usual `^`, `#` and `$` markers. It runs in linear time per line over the
raw bytes, with the two radius arrays reused across lines, so lines of 5,000
characters and files of 20,000 lines both finish far inside the time limits.

## Input and output

Under the make.fun grader, the test's lines are in `/input/<id>.in` (the only
file in `/input`) and the answers are written to `/output/<id>.out`. Every
input line ends with LF, the last one too; the empty piece after the final LF
is not a line, while empty lines inside the file are lines and answer `0`.

For local runs, when `/input` does not exist the program reads stdin and
writes stdout instead (`INPUT_DIR`/`OUTPUT_DIR` can override the directories):

```sh
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' | node main.ts
# 3
# 2
# 10
# 1
# 0
```

No dependencies; only Node's built-in `node:fs` and `node:path` are used.

## License

MIT — see [LICENSE](LICENSE).
