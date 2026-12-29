/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { FULL_MARK } from './height-scene.constants';

const rasterMark = (draft: SceneDraft, { part, x, y, covers }: PartPlace): void => {
  if (part.material !== 'water' && part.material !== 'glow') return;
  const target = part.material === 'water' ? draft.water : draft.glow;
  for (let row = y; row < y + part.height; row += 1) {
    for (let col = x; col < x + part.width; col += 1) {
      if (col >= 0 && row >= 0 && col < draft.width && row < draft.height && covers(col, row)) target[row * draft.width + col] = FULL_MARK;
    }
  }
};

export { rasterMark };
