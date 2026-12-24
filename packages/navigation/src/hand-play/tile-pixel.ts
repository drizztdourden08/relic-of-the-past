/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { HITBOX_TOP_PX, TILE_PX } from './hand-play.constants';
import type { WorldPoint } from './hand-play.type';

const tilePixel = (origin: WorldPoint, tile: GridPos): WorldPoint => ({
  x: origin.x + tile.col * TILE_PX,
  y: origin.y + tile.row * TILE_PX - HITBOX_TOP_PX,
});

export { tilePixel };
