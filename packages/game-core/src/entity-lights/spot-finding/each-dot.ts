/* @layer bridge-wasm @kind logic */
import type { LightPart } from '../light-parts';
import type { Dot } from './spot-finding.type';

const TILE_PX = 8;
const TILE_WORDS = 16;
const SHEET_ROW_WORDS = 0x100;
const VRAM_MASK = 0x7fff;

const colorAt = (vram: Uint16Array, tile: number, x: number, y: number): number => {
  const low = vram[(tile + y) & VRAM_MASK] ?? 0, high = vram[(tile + y + TILE_PX) & VRAM_MASK] ?? 0;
  const bit = TILE_PX - 1 - x;
  return ((low >> bit) & 1) | (((low >> (bit + 8)) & 1) << 1) | (((high >> bit) & 1) << 2) | (((high >> (bit + 8)) & 1) << 3);
};

const eachDot = (vram: Uint16Array, part: LightPart, colors: ReadonlySet<number>, found: Dot): void => {
  const { size, cell, isMirroredX, isMirroredY } = part;
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const tile = cell + (col >> 3) * TILE_WORDS + (row >> 3) * SHEET_ROW_WORDS;
      const color = colorAt(vram, tile, col & 7, row & 7);
      if (color === 0 || (colors.size > 0 && !colors.has(color))) continue;
      found(part.x + (isMirroredX ? size - 1 - col : col), part.y + (isMirroredY ? size - 1 - row : row));
    }
  }
};

export { eachDot };
