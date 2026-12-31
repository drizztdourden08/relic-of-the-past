/* @layer bridge-wasm @kind logic */
import { tileReader } from '../../shadow-casting/area-tiles';
import { PALETTE_ROW_MASK, PALETTE_SHIFT } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { isSliding } from '../ground-spikes';
import { floorOf } from './floor-of';
import { inksOf } from './inks-of';
import { NEVER_DRAWN, PICTURES_PER_STEP, ROOM_CELLS, ROW_INKS, WORD_SPAN } from './room-floors.constants';
import type { FloorPicture, RoomPictures, RoomWanted } from './room-floors.type';

const readPictures = ({ tiles, parts }: RoomWanted): (() => RoomPictures | null) => {
  const tileOf = tileReader(tiles), known = new Map<number, FloorPicture>();
  const keys = Array.from({ length: ROOM_CELLS }, (_, cell) => (tiles.words[cell] ?? 0) * WORD_SPAN + (tiles.words[ROOM_CELLS + cell] ?? 0));
  const waiting = [...new Set(keys)];
  const inksIn = (word: number): Uint8Array => {
    const row = ((word >> PALETTE_SHIFT) & PALETTE_ROW_MASK) * ROW_INKS;
    return tileOf(word).pixels.map((pixel) => (pixel ? row + pixel : 0));
  };
  let done = 0;
  return () => {
    if (done >= waiting.length) {
      const cells = keys.flatMap((key) => known.get(key) ?? []);
      return { cells, inks: inksOf(cells) };
    }
    for (const key of waiting.slice(done, done + PICTURES_PER_STEP)) {
      const lower = key % WORD_SPAN, below = isSliding(lower, tiles.attributes) ? NEVER_DRAWN : inksIn(lower);
      known.set(key, floorOf(inksIn(Math.floor(key / WORD_SPAN)).map((ink, at) => ink || (below[at] ?? 0)), parts));
    }
    done += PICTURES_PER_STEP;
    return null;
  };
};

export { readPictures };
