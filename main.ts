// One Line to Your Boss You'd Never Send — make.fun bounty
// u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.
//
// The entry is one line of at most 200 characters: what you would say to
// your boss if there were no consequences, naming the exact moment. The
// moment here is the oldest one in office life — an idea that "needed
// more thought" on Monday and came back on Thursday with a different
// name on the slide. Specific timeline, concrete artefact, and the turn
// saved for the last clause.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever leaves the gate's 1..200 cap.
//
// Run locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts
// (the output directory is created if it does not exist yet)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Monday, my idea "needed more thought." Thursday, you presented it to ' +
  'the executives. Funny how the only edit was the name on the slide.';

if (LINE.length < 1 || LINE.length > 200) {
  console.error(
    `entry refusal: the line is ${LINE.length} characters, outside the gate's 1..200 cap`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: ${LINE.length} characters`);
