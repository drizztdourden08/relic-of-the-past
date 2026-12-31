/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { GroundKinds } from '../ground-kinds';
import { numberStones } from '../ground-surfaces';
import type { GroundParts } from '../ground-surfaces';
import { layFloors } from './lay-floors';
import { openRoom } from './open-room';
import { readPictures } from './read-pictures';
import { FLOOR, ROOM_CELLS } from './room-floors.constants';
import type { RoomDraft } from './room-floors.type';

const numberBoards = ({ width, entries, surface: { bytes }, inks }: RoomDraft, palette: Uint16Array): (() => boolean) =>
  ([...inks.values()].some(({ floor }) => floor === FLOOR.boards) ? numberStones({ width, entries, palette, bytes, from: [0, 0] }) : () => true);

const roomInSteps = (tiles: AreaTiles, parts: GroundParts): (() => GroundKinds | null) => {
  const own = { ...tiles, words: tiles.words.slice(0, ROOM_CELLS * 2), vram: tiles.vram.slice(), cgram: tiles.cgram.slice() };
  const next = readPictures({ tiles: own, parts }), now: { draft: RoomDraft | null; steps: (() => boolean)[] } = { draft: null, steps: [] };
  return () => {
    if (!now.draft) {
      const pictures = next();
      if (!pictures) return null;
      const draft = now.draft = openRoom(pictures, parts);
      now.steps = [layFloors(draft), numberBoards(draft, own.cgram)];
      return null;
    }
    if (now.steps[0]?.()) now.steps.shift();
    if (now.steps.length > 0) return null;
    const { width, height, kinds, entries, clean, surface } = now.draft;
    return { width, height, kinds, entries, clean, surface };
  };
};

export { roomInSteps };
