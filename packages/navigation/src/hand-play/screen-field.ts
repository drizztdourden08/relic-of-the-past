/* @layer bridge-wasm @kind logic */
import type { SpotTest, StandField, WalkGround, WorldPoint } from './hand-play.type';
import { standField } from './stand-field';
import { tilePixel } from './tile-pixel';
import { worldTile } from './world-tile';

const screenField = ({ origin, span, isReached }: WalkGround, canStand: SpotTest, from: WorldPoint): StandField =>
  standField((tile) => isReached(tile) && canStand(tilePixel(origin, tile)), worldTile(origin, from, span), span);

export { screenField };
