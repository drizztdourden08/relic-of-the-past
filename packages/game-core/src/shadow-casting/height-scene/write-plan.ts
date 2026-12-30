/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { FULL_MARK, TINT_CHANNELS } from './height-scene.constants';

const writePlan = (draft: SceneDraft, place: PartPlace, at: { x: number; y: number }, height: number): void => {
  const x = at.x, y = Math.round(at.y);
  if (x < 0 || y < 0 || x >= draft.width || y >= draft.height) return;
  const cell = y * draft.width + x;
  if (height <= (draft.plan[cell] ?? 0)) return;
  draft.plan[cell] = height;
  draft.planLeaves[cell] = place.part.material === 'leaves' ? FULL_MARK : 0;
  for (const [channel, value] of place.tint.entries()) if (draft.tint) draft.tint[cell * TINT_CHANNELS + channel] = value * FULL_MARK;
};

export { writePlan };
