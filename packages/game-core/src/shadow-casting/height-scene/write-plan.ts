/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { draftCell } from './draft-cell';
import { FULL_MARK } from './height-scene.constants';
import { writeHang } from './write-hang';
import { writeTint } from './write-tint';

const writePlan = (draft: SceneDraft, place: PartPlace, at: { x: number; y: number; under?: number; stands?: number }, height: number): void => {
  const { gap = 0, material } = place.part;
  if (gap > 0) {
    writeHang(draft, place, at, { from: Math.max(gap, at.under ?? 0), to: height });
    return;
  }
  const cell = draftCell(draft, at);
  if (cell < 0 || height <= (draft.plan[cell] ?? 0)) return;
  draft.plan[cell] = height;
  draft.stands[cell] = at.stands ?? 0;
  draft.planLeaves[cell] = material === 'leaves' ? FULL_MARK : 0;
  writeTint(draft, place, cell);
};

export { writePlan };
