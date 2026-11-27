// Entry program for the make.fun news-image-20261127 bounty.
// It validates the 27 November 2026 front-page image held in this
// repository and copies it to the output directory the grader sets.
//
// The image lives next to this script, so the lookup is anchored to
// the script's own directory and never depends on where the grader
// happens to start the process from.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
const size = statSync(source).size;

// A PNG starts with its eight-byte signature; anything else is not
// the file this program is meant to hand over.
const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(signature)) {
  throw new Error("entry.png is not a PNG file");
}

// The first chunk must be IHDR, 25 bytes long: length (4), type (4),
// width (4), height (4), bit depth (1), colour type (1), compression (1),
// filter (1), interlace (1), then its CRC (4). The chunk type sits at
// bytes 12-15, after the 8-byte signature and the 4-byte length.
if (bytes.length < 33 || bytes.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
const depth = bytes[24];
const colour = bytes[25];
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
if (depth !== 8) {
  throw new Error(`entry.png bit depth is ${depth}, expected 8`);
}
if (colour < 2 || colour > 6) {
  throw new Error(`entry.png colour type is ${colour}, expected 2-6`);
}
if (size > 1048576) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}

// A well-formed PNG ends with an IEND chunk: length 0, type IEND,
// then its CRC. The last twelve bytes must read exactly that way.
const tail = bytes.subarray(bytes.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.toString("ascii", 4, 8) !== "IEND") {
  throw new Error("entry.png has no trailing IEND chunk");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(
  `entry.png accepted: ${width}x${height}, depth ${depth}, colour ${colour}, ${size} bytes`,
);
