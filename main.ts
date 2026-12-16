import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

function solve(data: Buffer): string {
  const counts = new Map<string, number>();
  const length = data.length;
  let start = 0;

  for (let i = 0; i <= length; i++) {
    if (i === length || data[i] <= 32) {
      if (i > start) {
        const word = data.toString('ascii', start, i);
        const previous = counts.get(word);
        counts.set(word, previous === undefined ? 1 : previous + 1);
      }
      start = i + 1;
    }
  }

  const top: [string, number][] = [];
  for (const [word, count] of counts) {
    let position = top.length;

    if (position === 10) {
      const last = top[9];
      if (count < last[1] || (count === last[1] && word > last[0])) {
        continue;
      }
      position = 9;
    }

    while (position > 0) {
      const previous = top[position - 1];
      if (previous[1] > count || (previous[1] === count && previous[0] < word)) {
        break;
      }
      top[position] = previous;
      position--;
    }

    top[position] = [word, count];
  }

  let output = '';
  for (const [word, count] of top) {
    output += `${word} ${count}\n`;
  }
  return output;
}

if (existsSync('/input')) {
  mkdirSync('/output', { recursive: true });
  for (const name of readdirSync('/input')) {
    if (name.endsWith('.in')) {
      const result = solve(readFileSync(`/input/${name}`));
      writeFileSync(`/output/${name.slice(0, -3)}.out`, result);
    }
  }
} else {
  process.stdout.write(solve(readFileSync(0)));
}
