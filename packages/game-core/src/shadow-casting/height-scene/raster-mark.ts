/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { FULL_MARK } from './height-scene.constants';

const targetOf = ({ water, glow }: SceneDraft, { part }: PartPlace): Uint8Array | null => {
  if (part.material === 'water') return water;
  return part.material === 'glow' ? glow : null;
};

const rasterMark = (draft: SceneDraft, place: PartPlace): void => {
  const { part, x, y, covers } = place;
  const target = targetOf(draft, place);
  if (!target) return;
  const right = Math.min(draft.width, x + part.width), bottom = Math.min(draft.height, y + part.height);
  for (let row = Math.max(0, y); row < bottom; row += 1) {
    for (let col = Math.max(0, x); col < right; col += 1) {
      if (covers(col, row)) target[row * draft.width + col] = FULL_MARK;
    }
  }
};

export { rasterMark };
