/* @layer bridge-wasm @kind logic */
import { holeRoomOf } from '../hole-mask';
import type { KnownRoom, RoomTiles } from './live-holes.type';

const isSame = (one: Uint16Array, other: Uint16Array): boolean => {
  for (let at = 0; at < one.length; at += 1) if (one[at] !== other[at]) return false;
  return one.length === other.length;
};

const createRoomKeeper = (): { roomNow: (room: RoomTiles) => KnownRoom; hide: () => void; clear: () => void } => {
  let known: KnownRoom | null = null;
  return {
    roomNow: ({ index, tiles: read }) => {
      const tiles = read();
      if (known?.index === index && isSame(known.words, tiles.words)) return known;
      const { brightest, pictures } = known?.index === index ? known : { brightest: 0, pictures: 0 };
      known = { index, words: tiles.words.slice(), holes: holeRoomOf(tiles), brightest, pictures };
      return known;
    },
    hide: () => {
      if (known) known.pictures = 0;
    },
    clear: () => {
      known = null;
    },
  };
};

export { createRoomKeeper };
