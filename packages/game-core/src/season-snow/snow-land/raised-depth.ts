/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { hillAt } from './hill-at';
import { LOW_TOP, ROOF, ROOF_TOP } from './snow-depth.constants';
import type { CellPlace, SnowDraft } from './snow-land.type';
import { softStep } from './soft-step';
import { riseAt } from './surface-at';
import { valueAt } from './value-at';

const rowsToFront = ({ width, height, sorts }: SnowDraft, { cell, y }: CellPlace): number => {
  for (let row = 1; row <= ROOF.looks; row += 1) if (y + row >= height || sorts[cell + row * width] !== sorts[cell]) return row;
  return ROOF.none;
};

const roofDepth = ({ sorts, edges }: SnowDraft, place: CellPlace, front: number): number => {
  const { cell, worldX } = place, wide = softStep(0, ROOF.wideTo, valueAt(edges, cell));
  const plain = ROOF_TOP.full * (ROOF_TOP.edge + ROOF_TOP.wide * wide) * (ROOF_TOP.least + ROOF_TOP.hill * hillAt(place));
  if (front === ROOF.none) return plain;
  const isCorner = valueAt(edges, cell) < 1 && (sorts[cell - 1] !== sorts[cell] || sorts[cell + 1] !== sorts[cell]);
  return Math.max(plain, ROOF_TOP.lip + driftNoise(worldX, ROOF_TOP.lipRow, ROOF_TOP.lipSize, ROOF_TOP.lipTurn) * ROOF_TOP.lipWander) * (isCorner ? ROOF_TOP.corner : 1);
};

const lowDepth = ({ edges }: SnowDraft, place: CellPlace, front: number): number => {
  const { cell, worldX, worldY } = place;
  if (front < LOW_TOP.lipRows && driftNoise(worldX, worldY, LOW_TOP.size, LOW_TOP.turn) > LOW_TOP.least1) return front < 2 ? LOW_TOP.first : LOW_TOP.second;
  return LOW_TOP.full * (LOW_TOP.edge + LOW_TOP.wide * softStep(0, ROOF.wideTo, valueAt(edges, cell))) * (LOW_TOP.least + LOW_TOP.hill * hillAt(place));
};

const raisedDepth = (draft: SnowDraft, place: CellPlace): number =>
  (riseAt(draft.scene, place.cell) >= ROOF.rise ? roofDepth : lowDepth)(draft, place, rowsToFront(draft, place));

export { raisedDepth };
