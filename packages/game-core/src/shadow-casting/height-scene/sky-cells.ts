/* @layer bridge-wasm @kind logic */
import { groundLevelsOf } from '@rotp/game-data/light-data';
import { SKY_RIM } from './height-scene.constants';
import type { GroundScreen } from './height-scene.type';

const skyCells = ({ screenId, grid, levels }: GroundScreen, cols: number, rows: number): Uint8Array | null => {
  const known = (grid ?? groundLevelsOf(screenId))?.cells ?? [];
  const isSky = Uint8Array.from({ length: cols * rows }, (_, cell) => (known[cell] === 'sky' ? 1 : 0));
  for (const { level, runs } of levels) if (level === 'sky') for (const [row, from, to] of runs) isSky.fill(1, row * cols + from, row * cols + to + 1);
  if (!isSky.includes(1)) return null;
  const isNear = (cell: number): boolean => {
    const col = cell % cols, row = Math.floor(cell / cols);
    for (let y = Math.max(0, row - SKY_RIM); y <= Math.min(rows - 1, row + SKY_RIM); y += 1) {
      if (isSky.subarray(y * cols + Math.max(0, col - SKY_RIM), y * cols + Math.min(cols, col + SKY_RIM + 1)).includes(1)) return true;
    }
    return false;
  };
  const isToward = (cell: number, step: number): boolean => Array.from({ length: SKY_RIM }, (_, away) => cell + step * (away + 1)).some((at) => isSky[at] === 1);
  const isOverSky = (cell: number): boolean => [1, cols].some((step) => isToward(cell, step) && isToward(cell, -step));
  return isSky.map((sky, cell) => (sky === 1 || (typeof known[cell] === 'number' ? isOverSky(cell) : isNear(cell)) ? 1 : 0));
};

export { skyCells };
