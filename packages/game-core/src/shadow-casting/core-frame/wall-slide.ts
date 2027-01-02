/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { SCREEN_TILES, WALL_GONE } from './core-frame.constants';
import type { WallSlide } from './core-frame.type';
import { frontWallCells } from './front-wall-cells';
import { BESIDE_WALL_PX } from './wall-slide.constants';

const wallSlide = (tiles: AreaTiles, shift: number): WallSlide | null => {
  if (shift === 0 || shift === WALL_GONE) return null;
  const cells = frontWallCells(tiles), cols = cells.map((cell) => cell % SCREEN_TILES), rows = cells.map((cell) => Math.floor(cell / SCREEN_TILES));
  if (cells.length === 0) return null;
  return {
    shift,
    left: Math.min(...cols) * TILE_PX - shift - BESIDE_WALL_PX, right: (Math.max(...cols) + 1) * TILE_PX - shift + BESIDE_WALL_PX,
    top: Math.min(...rows) * TILE_PX, bottom: (Math.max(...rows) + 1) * TILE_PX,
  };
};

export { wallSlide };
