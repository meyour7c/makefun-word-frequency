import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';

const files = ['main.mjs', 'main.ts'];
const temporaryDirectory = mkdtempSync(join(tmpdir(), 'word-frequency-test-'));

function run(file, input) {
  const result = spawnSync(process.execPath, [resolve(file)], {
    input,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });

  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${file} failed:\n${result.stderr}`);
  return result.stdout;
}

function expectedOutput(input) {
  const counts = new Map();
  for (const word of input.match(/[a-z]+/g) || []) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .slice(0, 10)
    .map(([word, count]) => `${word} ${count}\n`)
    .join('');
}

function wordFor(index) {
  let word = '';
  do {
    word = String.fromCharCode(97 + (index % 26)) + word;
    index = Math.floor(index / 26);
  } while (index > 0);
  return word;
}

try {
  assert.ok(!existsSync('/input'), 'stdin tests require /input to be absent');
  for (const file of files) {
    assert.ok(existsSync(file), `${file} is missing`);
  }

  const cases = [
    {
      name: 'official sample',
      input: 'beta alpha beta gamma alpha beta\n delta alpha',
      expected: 'alpha 3\nbeta 3\ndelta 1\ngamma 1\n',
    },
    { name: 'empty', input: '', expected: '' },
    {
      name: 'tie-break and top-10 cutoff',
      input: 'z y x w v u t s r q p o n m l k j i h g f e d c b a',
      expected: 'a 1\nb 1\nc 1\nd 1\ne 1\nf 1\ng 1\nh 1\ni 1\nj 1\n',
    },
    {
      name: 'fewer than 10 and whitespace',
      input: '\tpear\napple  pear\r\nbanana\vapple\fpear ',
      expected: 'pear 3\napple 2\nbanana 1\n',
    },
  ];

  for (const file of files) {
    for (const test of cases) {
      assert.equal(run(file, test.input), test.expected, `${file}: ${test.name}`);
      console.log(`${file}: ${test.name} passed`);
    }
  }

  const words = Array.from({ length: 5000 }, (_, i) => wordFor(i));
  const chunks = [];
  for (let i = 0; i < 1_000_000; i++) {
    chunks.push(words[(i * 7919 + Math.floor(i / 97)) % words.length]);
  }
  const largeInput = chunks.join(' ');
  const largeExpected = expectedOutput(largeInput);
  const largeInputPath = join(temporaryDirectory, 'large.in');
  writeFileSync(largeInputPath, largeInput);
  const inputBuffer = readFileSync(largeInputPath);

  for (const file of files) {
    const start = performance.now();
    const actual = run(file, inputBuffer);
    const elapsed = performance.now() - start;
    assert.equal(actual, largeExpected, `${file}: large generated case`);
    console.log(`${file}: large generated case passed in ${elapsed.toFixed(1)} ms`);
  }

  console.log('All tests passed.');
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  rmSync(temporaryDirectory, { recursive: true, force: true });
}
