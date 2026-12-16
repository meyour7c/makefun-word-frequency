# Entry: Top-10 Word Frequency in Node.js

## Summary

A standard-library Node.js solution that scans input bytes once, counts words
with a `Map`, and selects the top 10 with a bounded sorted array.

## Entry points

- `main.mjs`: JavaScript entry point.
- `main.ts`: equivalent TypeScript entry point for Node.js 22 type stripping.

If `/input` exists, each `.in` file is read and its result is written to the
corresponding `.out` file in `/output`. Otherwise, the program reads standard
input and writes standard output.

## Ordering

Entries are ordered by count descending, then word ascending. At most 10
entries are printed.

## Verification

Run `node test.mjs` with Node.js 22 and `/input` absent. The self-contained
suite covers the supplied sample, empty input, ties and the top-10 cutoff,
fewer than 10 distinct words, and a large generated timing case.
