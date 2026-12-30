/* @layer bridge-wasm @kind logic */
import type { PartPlace, SceneDraft } from './height-scene.type';
import { writePlan } from './write-plan';
import { writeSurface } from './write-surface';

const rasterRound = (draft: SceneDraft, place: PartPlace): void => {
  const { part, x: left, y: top } = place;
  const wide = part.width / 2, tall = part.height / 2;
  const up = Math.min(part.rise / 2, tall * 0.98);
  const deep = Math.sqrt(tall * tall - up * up);
  const centerX = left + wide, middle = part.lift + part.front + up, centerY = top + tall + middle;
  const tilt = Math.atan2(up, deep);

  for (let x = left; x < left + part.width; x += 1) {
    const across = (x + 0.5 - centerX) / wide;
    const chord = Math.sqrt(Math.max(0, 1 - across * across));
    if (chord === 0) continue;
    for (let y = top; y < top + part.height; y += 1) {
      const down = (y + 0.5 - top - tall) / (tall * chord);
      if (Math.abs(down) > 1) continue;
      const turn = Math.acos(down) - tilt;
      const south = chord * Math.cos(turn), upward = chord * Math.sin(turn);
      writeSurface(draft, place, {
        x, y, rise: middle + up * upward, footing: centerY + deep * south, normalX: across, normalY: south,
      });
    }
    for (let y = Math.ceil(centerY - deep * chord); y <= centerY + deep * chord; y += 1) {
      const along = (y - centerY) / deep;
      const height = middle + up * Math.sqrt(Math.max(0, chord * chord - along * along));
      writePlan(draft, place, { x, y, under: 2 * middle - height }, height);
    }
  }
};

export { rasterRound };
