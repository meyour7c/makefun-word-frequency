# Top-10 word frequency

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/meyour7c/makefun-word-frequency/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/meyour7c/makefun-word-frequency/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)


Count lowercase ASCII words and print up to 10 entries, ordered by descending
frequency and then ascending lexicographic word order.

## Requirements checklist

- Node.js 22; standard library only.
- Input consists of lowercase ASCII words separated by whitespace.
- Each output line is `word count`.
- If `/input` exists, process every file ending in `.in` and write the matching
  `.out` file under `/output`.
- Otherwise, read standard input and write standard output.
- Both `main.mjs` and type-stripped `main.ts` implement the same behavior.

## Architecture

The program reads each input into a buffer and scans its bytes once to identify
words. A `Map` holds their counts. It then maintains a sorted array containing
at most 10 candidates, avoiding a full sort of all distinct words.

For input of `N` bytes and `D` distinct words, the scan takes O(N) time and
selection takes O(10D) time. Memory use is O(N + D), excluding the bytes
needed to store the distinct word strings.

## Setup and verification

Save the three program and test files in one directory. With Node.js 22:

```sh
node test.mjs
node main.mjs < example.in
node --experimental-strip-types main.ts < example.in
```

The test script checks both entry points against the sample, empty input,
tie-breaking, fewer than 10 words, and a large generated case. It prints elapsed
wall-clock time for the generated case, including process startup. Run the test
when `/input` is absent so the programs use standard input.
