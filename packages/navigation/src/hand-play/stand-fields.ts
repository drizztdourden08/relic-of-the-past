/* @layer bridge-wasm @kind logic */
import { HOP_STEPS } from './hand-play.constants';
import type { StandFields, StandSpot, WorldPoint } from './hand-play.type';
import { tilePixel } from './tile-pixel';

const standFields = (origin: WorldPoint, stand: StandSpot | null): StandFields => {
  if (!stand) return { standTile: null, standPosition: null, reachable: false, needsLedgeHop: false, steps: null };
  return {
    standTile: stand.tile,
    standPosition: tilePixel(origin, stand.tile),
    reachable: true,
    needsLedgeHop: stand.steps >= HOP_STEPS,
    steps: stand.steps,
  };
};

export { standFields };
