/* @layer bridge-wasm @kind logic */
import { ATLAS_SIDE, SHALLOW, TILES_ACROSS, TILE_NATURE, WATER_ROW } from '../water-ground/water-ground.constants';
import type { WaterGround } from '../water-ground';

const isWetTile = ({ depths, natures }: WaterGround, cell: number, word: number): boolean =>
  depths[cell] === SHALLOW && natures[word & 1023] === TILE_NATURE.wet && ((word >> 10) & 7) === WATER_ROW;

const isWetPixel = ({ atlas, kinds }: WaterGround, word: number, x: number, y: number): boolean => {
  const tile = word & 1023, corner = Math.floor(tile / TILES_ACROSS) * 8 * ATLAS_SIDE + (tile % TILES_ACROSS) * 8;
  const u = word & 0x4000 ? 7 - x : x, v = word & 0x8000 ? 7 - y : y, ink = atlas[corner + v * ATLAS_SIDE + u] ?? 0;
  return ink !== 0 && ((kinds.classes[WATER_ROW * 16 + ink] ?? 0) & 7) !== 0;
};

const wetTileMask = (ground: WaterGround, cell: number): readonly [upper: number, lower: number] => {
  const halves: [number, number] = [0, 0], word = ground.words[cell] ?? 0;
  if (!isWetTile(ground, cell, word)) return halves;
  for (let y = 0; y < 8; y += 1) for (let x = 0; x < 8; x += 1) if (isWetPixel(ground, word, x, y)) halves[y < 4 ? 0 : 1] |= 1 << ((y % 4) * 8 + x);
  return halves;
};

export { wetTileMask };
