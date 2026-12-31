/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { cliffSides } from './cliff-sides';
import { FOOT_SIDEWAYS, LOWEST_CLIFF } from './height-scene.constants';
import type { AreaSize, BaseStep, CliffFaces, GroundBase } from './height-scene.type';
import { nearestLevel } from './nearest-level';
import { raiseCliffs } from './raise-cliffs';
import { slopeCells } from './slope-cells';

const cellFaces = ({ cols, width, height }: AreaSize, tiles: GroundBase['tiles'], { low, high }: { low: Float32Array; high: Float32Array }): CliffFaces => {
  const levels = new Float32Array(width * height), lows = new Float32Array(width * height), highs = new Float32Array(width * height), pixels: number[] = [];
  for (let at = 0; at < levels.length; at += 1) {
    const cell = Math.floor(at / width / TILE_PX) * cols + Math.floor((at % width) / TILE_PX), tile = tiles[cell];
    lows[at] = low[cell] ?? 0;
    highs[at] = high[cell] ?? 0;
    levels[at] = typeof tile === 'number' ? tile : Infinity;
    if (tile !== 'cliff' || (highs[at] ?? 0) - (lows[at] ?? 0) < LOWEST_CLIFF) continue;
    levels[at] = NaN;
    pixels.push(at);
  }
  return { levels, lows, highs, pixels: Int32Array.from(pixels) };
};

const faceSteps = (area: AreaSize, base: GroundBase, walked: GroundBase['tiles']): BaseStep => () => {
  if (!base.tiles.includes('cliff')) return base;
  const { width } = area, sides = cliffSides(area, walked), faces = cellFaces(area, base.tiles, sides), { levels, lows, highs } = faces;
  const footSearch = nearestLevel(faces, lows, { width, sideways: FOOT_SIDEWAYS, fits: (at, face) => levels[at] === lows[face] });
  const brinkSearch = nearestLevel(faces, highs, { width, sideways: 1, fits: (at, face) => levels[at] === highs[face] });
  const raise: BaseStep = () => {
    const foot = footSearch(), brink = foot && brinkSearch();
    return foot && brink ? raiseCliffs(area, base, faces, { foot, brink, cells: slopeCells(area, base.tiles, sides) }) : raise;
  };
  return raise;
};

export { faceSteps };
