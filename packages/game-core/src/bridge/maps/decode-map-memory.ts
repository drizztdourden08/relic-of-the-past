/* @layer bridge-wasm @kind logic */
import type { MapSave } from '@rotp/game-data';
import { AREA_COUNT, FIRST_DUNGEON_BIT, MAP_MEMORY_AT, NO_ROOM, SEEN_KINDS, SEEN_STRIDE } from './map-memory.constants';
import type { MapMemory } from './map-memory.type';
import { roomWordAt } from './room-word-at';
import { screenBitOf } from './screen-bit-of';

const wordAt = (bytes: Uint8Array, at: number): number => (bytes[at] ?? 0) | ((bytes[at + 1] ?? 0) << 8);

const seenFactsOf = (bytes: Uint8Array): ReadonlySet<string> => {
  const facts = Array.from({ length: bytes[MAP_MEMORY_AT.seen] ?? 0 }, (_, fact) => MAP_MEMORY_AT.seen + 1 + fact * SEEN_STRIDE);
  return new Set(facts.map((at) => `${SEEN_KINDS[bytes[at] ?? 0]}:${wordAt(bytes, at + 1)}`));
};

const saveOf = (bytes: Uint8Array): MapSave => {
  const seen = seenFactsOf(bytes);
  return {
    roomWord: (room) => {
      const word = roomWordAt(room);
      return word === null ? 0 : wordAt(bytes, MAP_MEMORY_AT.rooms + word * 2);
    },
    areaFlags: (area) => (area < AREA_COUNT ? bytes[MAP_MEMORY_AT.areaFlags + area] ?? 0 : 0),
    isScreenVisited: (screen) => {
      const bit = screenBitOf(screen);
      return bit >= 0 && ((bytes[MAP_MEMORY_AT.screens + (bit >> 3)] ?? 0) & (1 << (bit & 7))) !== 0;
    },
    isSeen: (kind, room) => seen.has(`${kind}:${room}`),
  };
};

const decodeMapMemory = (bytes: Uint8Array): MapMemory => {
  const room = wordAt(bytes, MAP_MEMORY_AT.room);
  const holds = (at: number, palaceIndex: number): boolean => (wordAt(bytes, at) & (FIRST_DUNGEON_BIT >> (palaceIndex >> 1))) !== 0;
  return {
    room: room === NO_ROOM ? null : room,
    palaceIndex: bytes[MAP_MEMORY_AT.palace] ?? 0,
    area: bytes[MAP_MEMORY_AT.area] ?? 0,
    itemsOf: (palaceIndex) => ({
      map: holds(MAP_MEMORY_AT.maps, palaceIndex),
      compass: holds(MAP_MEMORY_AT.compasses, palaceIndex),
      bigKey: holds(MAP_MEMORY_AT.bigKeys, palaceIndex),
    }),
    save: saveOf(bytes),
  };
};

export { decodeMapMemory };
