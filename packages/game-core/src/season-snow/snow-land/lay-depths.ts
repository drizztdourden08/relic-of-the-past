/* @layer bridge-wasm @kind logic */
import { placeDice } from '../../seasons/season-land/place-dice';
import { cellPlace } from './cell-place';
import { driftNoise } from './drift-noise';
import { groundDepth } from './ground-depth';
import { leavesDepth } from './leaves-depth';
import { raisedDepth } from './raised-depth';
import { LATE, THING_DEPTH } from './snow-depth.constants';
import { HOLD, SORT } from './snow-land.constants';
import type { CellPlace, SnowDraft } from './snow-land.type';
import { riseAt } from './surface-at';
import { valueAt } from './value-at';

const naturalDepth = (draft: SnowDraft, place: CellPlace): number => {
  const share = valueAt(draft.shares, place.cell), sort = draft.sorts[place.cell];
  if (sort === SORT.leaves) return Math.max(0, leavesDepth(draft, place));
  if (sort === SORT.ground) return Math.max(0, groundDepth(draft, place) * share);
  return Math.max(0, (sort === SORT.raised ? raisedDepth(draft, place) : THING_DEPTH) * share);
};

const depthAt = (draft: SnowDraft, place: CellPlace): number => {
  const own = valueAt(draft.own, place.cell), natural = naturalDepth(draft, place);
  return own >= 0 ? own : natural;
};

const lateAt = ({ light }: SnowDraft, { cell, worldX, worldY }: CellPlace): number => {
  const wide = driftNoise(worldX, worldY * LATE.stretch, LATE.wideSize, LATE.wideSize) * LATE.wide, small = driftNoise(worldX, worldY, LATE.smallSize, LATE.smallTurn) * LATE.small;
  return Math.min(1, LATE.dice * placeDice(worldX, worldY, LATE.diceTurn) + wide + small + (LATE.dark - Math.min(LATE.dark, valueAt(light, cell))) * LATE.darkShare);
};

const layDepths = (draft: SnowDraft): Float32Array => {
  const hold = new Float32Array(draft.sorts.length * HOLD.channels);
  for (let cell = 0; cell < draft.sorts.length; cell += 1) {
    const rise = Math.max(0, riseAt(draft.scene, cell)), sort = valueAt(draft.sorts, cell), place = cellPlace(draft, cell);
    if (sort === SORT.none) hold.set([0, rise, 0, 0], cell * HOLD.channels);
    else hold.set([depthAt(draft, place), draft.isGap[cell] ? 0 : rise, lateAt(draft, place), sort], cell * HOLD.channels);
  }
  return hold;
};

export { layDepths };
