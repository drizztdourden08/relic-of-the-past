/* @layer renderer-app @kind logic */
import type { StandAim } from '@rotp/navigation';
import { SCREEN_TILES, TILE_PX } from './hand-play.constants';
import type { LiveScreen, WalkAim } from './hand-play.type';

const walkAim = ({ ground, quarters }: LiveScreen, { tile, position }: StandAim, covers: boolean): WalkAim => {
  const corner = {
    x: ground.origin.x + Math.floor(tile.col / SCREEN_TILES) * SCREEN_TILES * TILE_PX,
    y: ground.origin.y + Math.floor(tile.row / SCREEN_TILES) * SCREEN_TILES * TILE_PX,
  };
  const quarter = quarters.find(({ screen }) => screen.origin.x === corner.x && screen.origin.y === corner.y);
  return {
    screenId: quarter?.screenId ?? null,
    tile: { row: tile.row % SCREEN_TILES, col: tile.col % SCREEN_TILES },
    position,
    covers,
  };
};

export { walkAim };
