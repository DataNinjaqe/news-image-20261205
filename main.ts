// Entrypoint for the make.fun news-image-20261205 bounty.
//
// The finished front page lives in entry.png next to this file (render.py
// draws it). This file only moves that picture into the directory the
// grader names through MAKEFUN_OUTPUT_DIR, falling back to /output when
// the variable is unset. It draws nothing and fetches nothing.
//
// Try it by hand:
//   python3 render.py
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. Failures throw instead of passing
// silently, so a missing or empty picture can never look like a success.

import { copyFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const picture = resolve(import.meta.dirname, "entry.png");
const destinationDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

async function main(): Promise<void> {
  const pictureInfo = await stat(picture).catch(() => {
    throw new Error("entry.png is not there yet — run `python3 render.py` first");
  });
  if (!pictureInfo.isFile()) {
    throw new Error("entry.png is not a regular file");
  }
  if (pictureInfo.size === 0) {
    throw new Error("entry.png is empty — re-run `python3 render.py`");
  }

  const destination = resolve(destinationDir, "entry.png");
  await copyFile(picture, destination);
  // Re-read the copy and compare sizes: a short write would otherwise
  // pass unnoticed, and the grader would grade a truncated picture.
  const copiedInfo = await stat(destination);
  if (copiedInfo.size !== pictureInfo.size) {
    throw new Error(
      `copy mismatch: ${copiedInfo.size} bytes landed, ${pictureInfo.size} expected`,
    );
  }
  console.log(`entry.png (${copiedInfo.size} bytes): ${picture} -> ${destination}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
