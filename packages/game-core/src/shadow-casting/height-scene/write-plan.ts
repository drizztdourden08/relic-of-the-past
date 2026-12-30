/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { FULL_MARK } from './height-scene.constants';
import { writeHang } from './write-hang';
import { writeTint } from './write-tint';

const writePlan = (draft: SceneDraft, place: PartPlace, at: { x: number; y: number; under?: number }, height: number): void => {
  const { gap = 0, material } = place.part;
  if (gap > 0) {
    writeHang(draft, place, at, { from: Math.max(gap, at.under ?? 0), to: height });
    return;
  }
  const x = at.x, y = Math.round(at.y);
  if (x < 0 || y < 0 || x >= draft.width || y >= draft.height) return;
  const cell = y * draft.width + x;
  if (height <= (draft.plan[cell] ?? 0)) return;
  draft.plan[cell] = height;
  draft.planLeaves[cell] = material === 'leaves' ? FULL_MARK : 0;
  writeTint(draft, place, cell);
};

export { writePlan };
