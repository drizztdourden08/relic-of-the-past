/* @layer bridge-wasm @kind logic */
import { isWaterAttribute, tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { groundKinds } from './ground-kinds';
import { roomPictures } from './room-pictures';
import { ROOM_CELLS } from './room-scene.constants';
import type { ShownTiles } from './room-scene.type';

const shownTiles = (tiles: AreaTiles): ShownTiles => {
  const { words, attributes } = tiles;
  const tileOf = tileReader(tiles);
  const natureOf = (word: number): number => attributes[word % attributes.length] ?? 0;
  const isDrawn = (word: number): boolean => tileOf(word).pixels.some((pixel) => pixel !== 0);
  const shown = { words: new Uint16Array(ROOM_CELLS), isLower: new Uint8Array(ROOM_CELLS), covered: new Uint8Array(ROOM_CELLS), isBasin: new Uint8Array(ROOM_CELLS) };
  const natures = new Uint8Array(ROOM_CELLS);
  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    const upper = words[cell] ?? 0, lower = words[ROOM_CELLS + cell] ?? 0;
    const isLower = !isDrawn(upper) && isDrawn(lower);
    const word = isLower ? lower : upper;
    shown.isBasin[cell] = !isLower && isWaterAttribute(natureOf(lower)) ? 1 : 0;
    shown.words[cell] = word;
    natures[cell] = natureOf(word);
    shown.isLower[cell] = isLower ? 1 : 0;
    shown.covered[cell] = tileOf(upper).pixels.reduce((sum, pixel) => sum + (pixel !== 0 ? 1 : 0), 0);
  }
  const pictures = roomPictures(tiles);
  return { ...shown, pictures, kinds: groundKinds(natures, pictures) };
};

export { shownTiles };
