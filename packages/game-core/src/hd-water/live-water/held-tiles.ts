/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { MIRROR_X, MIRROR_Y } from '../../shadow-casting/area-tiles/area-tiles.constants';
import type { TileBox } from './live-water.type';

const heldTo = (value: number, from: number, to: number): number => {
  if (value >= from && value < to) return value;
  return Math.min(to - 1, Math.max(from, value < from ? 2 * from - 1 - value : 2 * to - 1 - value));
};

const heldTiles = (tiles: AreaTiles, box: TileBox | null): AreaTiles => {
  if (!box) return tiles;
  const { cols, rows, stride, vram, cgram, attributes, tileBase, words } = tiles, [left, top, right, bottom] = box;
  const held = words.map((_, at) => {
    const col = at % stride, row = Math.floor(at / stride), fromCol = heldTo(col, left, right), fromRow = heldTo(row, top, bottom);
    return (words[fromRow * stride + fromCol] ?? 0) ^ (fromCol === col ? 0 : MIRROR_X) ^ (fromRow === row ? 0 : MIRROR_Y);
  });
  return { cols, rows, stride, vram, cgram, attributes, tileBase, withoutShadows: null, corrected: null, words: held };
};

export { heldTiles };
