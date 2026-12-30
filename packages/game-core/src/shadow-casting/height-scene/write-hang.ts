/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { FULL_MARK } from './height-scene.constants';
import { writeTint } from './write-tint';

const writeHang = (draft: SceneDraft, place: PartPlace, at: { x: number; y: number }, { from, to }: { from: number; to: number }): void => {
  const x = at.x, y = Math.round(at.y);
  if (x < 0 || y < 0 || x >= draft.width || y >= draft.height) return;
  const cell = y * draft.width + x;
  if (to <= (draft.hangTo[cell] ?? 0)) return;
  draft.hangFrom[cell] = from;
  draft.hangTo[cell] = to;
  draft.hangLeaves[cell] = place.part.material === 'leaves' ? FULL_MARK : 0;
  writeTint(draft, place, cell);
};

export { writeHang };
