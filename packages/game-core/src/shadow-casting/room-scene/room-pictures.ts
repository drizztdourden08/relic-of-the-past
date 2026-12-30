/* @layer bridge-wasm @kind logic */
import { tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { BLACK_PICTURE, PALETTE_COLORS, PALETTE_MASK, PALETTE_SHIFT, ROOM_CELLS } from './room-scene.constants';

const roomPictures = ({ words, cgram, ...tiles }: AreaTiles): string[] => {
  const tileOf = tileReader({ words, cgram, ...tiles });
  const known = new Map<number, string>();
  const colorsOf = (word: number): (number | null)[] => {
    const palette = ((word >> PALETTE_SHIFT) & PALETTE_MASK) * PALETTE_COLORS;
    return Array.from(tileOf(word).pixels, (pixel) => (pixel === 0 ? null : cgram[palette + pixel] ?? 0));
  };
  const pictureOf = (upper: number, lower: number): string => {
    const under = colorsOf(lower);
    const colors = colorsOf(upper).map((color, at) => color ?? under[at] ?? cgram[0] ?? 0);
    return colors.every((color) => color === 0) ? BLACK_PICTURE : colors.join();
  };
  return Array.from({ length: ROOM_CELLS }, (_, cell) => {
    const upper = words[cell] ?? 0, lower = words[ROOM_CELLS + cell] ?? 0;
    const pair = upper * 0x10000 + lower;
    const picture = known.get(pair) ?? pictureOf(upper, lower);
    known.set(pair, picture);
    return picture;
  });
};

export { roomPictures };
