/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { CROWN, CROWN_BREAK, MARKS, SORT } from './snow-land.constants';
import type { SnowDraft } from './snow-land.type';
import { softStep } from './soft-step';
import { riseAt } from './surface-at';
import { valueAt } from './value-at';

const isCrown = ({ scene, sorts }: SnowDraft, cell: number): boolean =>
  cell >= 0 && cell < sorts.length && valueAt(scene.marks, cell * MARKS.channels) > MARKS.isLeaf && riseAt(scene, cell) >= CROWN.high;

const lumpAt = (x: number, y: number): number =>
  driftNoise(x + y * CROWN_BREAK.slant, y * CROWN_BREAK.stretch, CROWN_BREAK.size, 13) * CROWN_BREAK.share + driftNoise(x, y * CROWN_BREAK.fineStretch, CROWN_BREAK.fine, 14) * CROWN_BREAK.fineShare;

const breakColumn = (draft: SnowDraft, x: number, line: number): void => {
  const { width, home, shares, sorts } = draft;
  for (let row = -CROWN_BREAK.above; row < CROWN_BREAK.below; row += 1) {
    const cell = (line + row) * width + x;
    if (!isCrown(draft, cell)) {
      if (row >= 0) return;
      continue;
    }
    const kept = softStep(CROWN_BREAK.from, CROWN_BREAK.to, lumpAt(x + home[0], line + row + home[1]) - (CROWN_BREAK.least + row * CROWN_BREAK.perRow));
    shares[cell] = row < 0 ? Math.min(valueAt(shares, cell), kept) : kept * CROWN_BREAK.below1;
    sorts[cell] = kept > CROWN_BREAK.seen ? SORT.leaves : SORT.none;
  }
};

const breakCrowns = (draft: SnowDraft): void => {
  const { width, height, isCap, scene } = draft;
  for (let x = 0; x < width; x += 1) {
    for (let y = 1; y < height; y += 1) {
      const cell = y * width + x;
      if (isCap[cell - width] === 1 && isCap[cell] !== 1 && valueAt(scene.marks, cell * MARKS.channels) > MARKS.isLeaf) breakColumn(draft, x, y);
    }
  }
};

export { breakCrowns };
