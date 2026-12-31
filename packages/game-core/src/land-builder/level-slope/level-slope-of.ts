/* @layer bridge-wasm @kind logic */
import { FADES_OVER, REACHES_ON, ROUNDS } from './level-slope.constants';
import type { LevelSlope, SideLifts } from './level-slope.type';

const layFixed = ({ left, right, top, bottom }: SideLifts, size: number, lay: (cell: number, lift: number) => void): void => {
  for (let at = 0; at < size; at += 1) {
    const sides = [[left[at], at * size], [right[at], at * size + size - 1], [top[at], at], [bottom[at], (size - 1) * size + at]] as const;
    for (const [lift, cell] of sides) if (typeof lift === 'number') lay(cell, lift);
  }
};

const levelSlopeOf = (sides: SideLifts, size: number): LevelSlope => {
  const lifts = new Float32Array(size * size), isFixed = new Uint8Array(size * size), share = 1 / (4 + 1 / FADES_OVER ** 2);
  const state = { isFlat: true };
  layFixed(sides, size, (cell, lift) => {
    lifts[cell] = lift;
    isFixed[cell] = 1;
    if (lift !== 0) state.isFlat = false;
  });
  if (state.isFlat) return { size, lifts };
  for (let round = 0; round < ROUNDS; round += 1) {
    for (let cell = 0; cell < lifts.length; cell += 1) {
      if (isFixed[cell] === 1) continue;
      const col = cell % size, own = lifts[cell] ?? 0;
      const beside = (col > 0 ? lifts[cell - 1] ?? 0 : own) + (col < size - 1 ? lifts[cell + 1] ?? 0 : own) + (cell >= size ? lifts[cell - size] ?? 0 : own) + (cell < size * (size - 1) ? lifts[cell + size] ?? 0 : own);
      lifts[cell] = own + (beside * share - own) * REACHES_ON;
    }
  }
  return { size, lifts };
};

export { levelSlopeOf };
