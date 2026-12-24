/* @layer bridge-wasm @kind logic */
import type { StandAim, StandField, WalkGround, WorldPoint } from './hand-play.type';
import { tilePixel } from './tile-pixel';

const standNear = (field: StandField, { origin, span }: WalkGround, point: WorldPoint): StandAim | null => {
  let best: StandAim | null = null;
  for (let index = 0; index < span * span; index++) {
    const tile = { row: Math.floor(index / span), col: index % span };
    if (!field.reaches(tile)) continue;
    const position = tilePixel(origin, tile);
    const distance = Math.round(Math.hypot(position.x - point.x, position.y - point.y));
    if (!best || distance < best.distance) best = { tile, position, distance };
  }
  return best;
};

export { standNear };
