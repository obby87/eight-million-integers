// Eight Million Integers, Least CPU Wins — make.fun entry (u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
//
// Reads the single case file from the input directory and writes count,
// sum, minimum and maximum to <output>/<id>.out, one integer per line,
// nothing else. The input directory is MAKEFUN_INPUT_DIR ("/input" in a
// container) and the output directory MAKEFUN_OUTPUT_DIR ("/output").
//
// Speed: the input is read once as a Buffer and scanned byte by byte in a
// single pass. There is no toString(), no split(), and no parseInt() per
// token — the three things that make a naive entry slow. Digits are
// accumulated by hand (v = v * 10 + (byte - 48)) and each integer updates
// the running count, sum, minimum and maximum as it is finished.
//
// Exactness: the sum is at most 8,000,000 x 1,000,000,000 = 8e15, which is
// below 2^53 (~9.007e15), so a plain JavaScript number adds these integers
// exactly. No BigInt is used (it would be slower for no benefit).
//
// Every integer in the file is counted, including a first line that looks
// like a count. Whitespace is space, tab, LF, CR (and VT/FF, treated the
// same way); it may lead, trail, run together, or be absent after the last
// integer. The whole run is synchronous, so wall time stays on the CPU
// clock and the entry never sleeps.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

// The harness mounts the case input at /input and the output at /output.
// Every mount also stands in for itself in the environment: on the process
// driver (grade-local) MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR name the
// staged host directories instead, so read those first and fall back to
// the mount paths. In a container both variables hold the mount paths.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The harness mounts exactly one case file in the input directory.
const names = readdirSync(inputDir);
let inName = "";
for (const n of names) {
  if (n.endsWith(".in")) {
    inName = n;
    break;
  }
}
const id = inName.slice(0, -3);
const buf = readFileSync(`${inputDir}/${inName}`);

let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;

const n = buf.length;
let i = 0;
while (i < n) {
  const b = buf[i];
  if (b === 45 || (b >= 48 && b <= 57)) {
    // Start of an integer: an optional '-' followed by digits.
    let neg = false;
    if (b === 45) {
      neg = true;
      i++;
    }
    let v = 0;
    while (i < n) {
      const d = buf[i];
      if (d < 48 || d > 57) break;
      v = v * 10 + (d - 48);
      i++;
    }
    if (neg) v = -v;
    count++;
    sum += v;
    if (v < min) min = v;
    if (v > max) max = v;
  } else {
    i++;
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${id}.out`, `${count}\n${sum}\n${min}\n${max}\n`);
