/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { GroundKinds } from '../ground-kinds';
import { withoutSpikes } from '../ground-spikes';
import type { SpikeFree } from '../ground-spikes';
import { numberStones } from '../ground-surfaces';
import type { GroundParts, SurfaceStep } from '../ground-surfaces';
import { codeBlocks, layRoomWalls } from '../ground-walls';
import type { RoomWallDraft } from '../ground-walls';
import { layFloors } from './lay-floors';
import { openRoom } from './open-room';
import { readPictures } from './read-pictures';
import { FLOOR, ROOM_CELLS, ROOM_COLS } from './room-floors.constants';
import type { RoomDraft } from './room-floors.type';

const numberBoards = ({ width, entries, surface: { bytes }, inks }: RoomDraft, palette: Uint16Array): (() => boolean) =>
  ([...inks.values()].some(({ floor }) => floor === FLOOR.boards) ? numberStones({ width, entries, palette, bytes, from: [0, 0] }) : () => true);

const wallsOf = ({ width, entries, cells, surface: { bytes } }: RoomDraft): RoomWallDraft => ({ width, entries, bytes, walls: Uint8Array.from(cells, ({ wall }) => wall) });

const wallSteps = (draft: RoomDraft): (() => SurfaceStep)[] => (draft.surface.parts.hasWalls ? [() => layRoomWalls(wallsOf(draft)), () => codeBlocks(wallsOf(draft))] : []);

const roomTiles = (tiles: AreaTiles, { hasSpikes }: GroundParts): SpikeFree => {
  const own = { ...tiles, words: tiles.words.slice(0, ROOM_CELLS * 2), vram: tiles.vram.slice(), cgram: tiles.cgram.slice() };
  return hasSpikes ? withoutSpikes(own) : { tiles: own, inks: null };
};

const withSpikes = (entries: Uint8Array, inks: Uint8Array, width: number): Uint8Array =>
  entries.map((entry, at) => {
    const ink = inks[Math.floor(at / width / TILE_PX) * ROOM_COLS + Math.floor((at % width) / TILE_PX)] ?? 0;
    return ink > 0 ? ink : entry;
  });

const roomInSteps = (tiles: AreaTiles, parts: GroundParts): (() => GroundKinds | null) => {
  const { tiles: own, inks: spikes } = roomTiles(tiles, parts);
  const next = readPictures({ tiles: own, parts }), now: { draft: RoomDraft | null; step: SurfaceStep | null; makers: (() => SurfaceStep)[] } = { draft: null, step: null, makers: [] };
  return () => {
    if (!now.draft) {
      const pictures = next();
      if (!pictures) return null;
      const draft = now.draft = openRoom(pictures, parts);
      now.makers = [() => layFloors(draft), () => numberBoards(draft, own.cgram), ...wallSteps(draft)];
      return null;
    }
    now.step ??= now.makers.shift()?.() ?? null;
    if (now.step) {
      if (now.step()) now.step = null;
      return null;
    }
    const { width, height, kinds, entries, clean, wallInks, surface } = now.draft;
    return { width, height, kinds, entries: spikes ? withSpikes(entries, spikes, width) : entries, clean, wallInks, hasSpikes: spikes !== null, surface };
  };
};

export { roomInSteps };
