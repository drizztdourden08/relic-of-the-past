/* @layer bridge-wasm @kind logic */
import { cellPlace } from './cell-place';
import { driftNoise } from './drift-noise';
import { SLOPE, VEIL_DEPTH, VEIL_SORT, VEIL_SWEPT, VEIL_WALL, VEIL_WIDE } from './snow-depth.constants';
import { HOLD, LOOK, SORT } from './snow-land.constants';
import type { CellPlace, SnowDraft } from './snow-land.type';
import { softStep } from './soft-step';
import { leanAt } from './surface-at';
import { valueAt } from './value-at';

const plainVeil = ({ worldX, worldY }: CellPlace): number => {
  const wide = driftNoise(worldX, worldY * VEIL_WIDE.stretch, VEIL_WIDE.size, VEIL_WIDE.turn) * VEIL_WIDE.share + driftNoise(worldX, worldY * VEIL_WIDE.smallStretch, VEIL_WIDE.small, VEIL_WIDE.smallTurn) * VEIL_WIDE.smallShare;
  const swept = softStep(VEIL_SWEPT.from, VEIL_SWEPT.to, driftNoise(worldX * VEIL_SWEPT.across + worldY * VEIL_SWEPT.down, worldY * VEIL_SWEPT.stretch, VEIL_SWEPT.size, VEIL_SWEPT.turn));
  return (VEIL_DEPTH.least + wide * VEIL_DEPTH.wide) * (VEIL_SWEPT.least + VEIL_SWEPT.share * swept);
};

const veilAt = (draft: SnowDraft, look: Uint8Array, place: CellPlace): number => {
  const { cell, worldX, worldY } = place, sort = draft.sorts[cell], plain = plainVeil(place);
  if (sort === SORT.ground) {
    const heap = softStep(VEIL_WALL.from, VEIL_WALL.to, valueAt(draft.walls, cell)) * (VEIL_WALL.least + VEIL_WALL.wander * driftNoise(worldX, worldY, VEIL_WALL.size, VEIL_WALL.turn));
    return plain + heap + (look[cell * LOOK.channels + LOOK.joint] ? VEIL_DEPTH.joint : 0);
  }
  if (sort !== SORT.raised) return plain * VEIL_DEPTH.leaves;
  if (Math.hypot(...leanAt(draft.scene, cell)) > SLOPE.lean) return plain * VEIL_DEPTH.tilted;
  return plain * VEIL_DEPTH.flat + softStep(VEIL_DEPTH.innerFrom, 1, valueAt(draft.edges, cell)) * VEIL_DEPTH.inner;
};

const layVeil = (draft: SnowDraft, hold: Float32Array, look: Uint8Array): void => {
  for (let cell = 0; cell < draft.sorts.length; cell += 1) {
    const isBare = !draft.sorts[cell] && !draft.isTrimmed[cell], veil = isBare ? 0 : Math.max(0, veilAt(draft, look, cellPlace(draft, cell)) * valueAt(draft.veils, cell)), at = cell * HOLD.channels;
    hold[at + HOLD.depth] = veil;
    if (veil > 0 && !draft.sorts[cell]) hold[at + HOLD.sort] = VEIL_SORT;
  }
};

export { layVeil };
