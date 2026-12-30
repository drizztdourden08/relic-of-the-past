/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { draftCell } from './draft-cell';
import { FULL_MARK } from './height-scene.constants';
import { writeTint } from './write-tint';

const writeHang = (draft: SceneDraft, place: PartPlace, at: { x: number; y: number }, { from, to }: { from: number; to: number }): void => {
  const cell = draftCell(draft, at);
  if (cell < 0 || to <= (draft.hangTo[cell] ?? 0)) return;
  draft.hangFrom[cell] = from;
  draft.hangTo[cell] = to;
  draft.hangLeaves[cell] = place.part.material === 'leaves' ? FULL_MARK : 0;
  draft.hangAbove[cell] = place.part.above ?? NaN;
  writeTint(draft, place, cell);
};

export { writeHang };
