/* @layer bridge-wasm @kind logic */
import { RIM_TILES } from './rimmed-land.constants';
import type { LandPart, RimLook } from './rimmed-land.type';

const holds = ({ across, down, pixels: { cols, rows } }: LandPart, col: number, row: number): boolean => col >= across && row >= down && col < across + cols && row < down + rows;

const rimLook = (parts: readonly [LandPart, ...LandPart[]]): RimLook => {
  const [own] = parts, { cols, rows } = own.pixels;
  return (rimCol, rimRow) => {
    const col = rimCol - RIM_TILES, row = rimRow - RIM_TILES, part = parts.find((one) => holds(one, col, row));
    if (part) return { part, col: col - part.across, row: row - part.down, isReal: true };
    return { part: own, col: Math.min(cols - 1, Math.max(0, col)), row: Math.min(rows - 1, Math.max(0, row)), isReal: false };
  };
};

export { rimLook };
