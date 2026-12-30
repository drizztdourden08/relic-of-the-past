/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaSize, LaidGround, LevelCell } from './height-scene.type';
import { nearSlopes } from './near-slopes';
import { slopeHeights } from './slope-heights';

const layGround = (area: AreaSize, tiles: readonly LevelCell[], levels: Float32Array, { cells, laid }: { cells: Float32Array; laid: LaidGround }): void => {
  const { cols, width } = area, slopes = nearSlopes(area, tiles), slopeAt = slopeHeights(area, cells);
  const isFlat = (at: number, level: number): boolean =>
    Number.isFinite(level) && slopes[Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX)] !== 1;
  for (const [at, level] of levels.entries()) {
    if (Number.isNaN(level)) continue;
    const height = isFlat(at, level) ? level : slopeAt(at);
    if (Number.isNaN(height)) continue;
    laid.heights[at] = height;
    laid.normalX[at] = 0;
    laid.normalY[at] = 0;
  }
};

export { layGround };
