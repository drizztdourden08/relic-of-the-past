/* @layer bridge-wasm @kind logic */
import type { HandScreen, SpotTest, StandField, WorldPoint } from './hand-play.type';
import { inGrid } from './in-grid';
import { isReached } from './is-reached';
import { standField } from './stand-field';
import { tilePixel } from './tile-pixel';
import { worldTile } from './world-tile';

const screenField = ({ origin, reachable }: HandScreen, canStand: SpotTest, from: WorldPoint): StandField | null => {
  const start = worldTile(origin, from);
  if (!inGrid(start)) return null;
  return standField((tile) => isReached(reachable, tile.row, tile.col) && canStand(tilePixel(origin, tile)), start);
};

export { screenField };
