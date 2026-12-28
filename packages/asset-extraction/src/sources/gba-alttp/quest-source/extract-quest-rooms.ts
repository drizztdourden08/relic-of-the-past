/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { ENTITY_POINTER_TABLE } from '../dungeon-source/dungeon-source.constants';
import { readRoomPointer } from '../dungeon-source/read-room-pointer';
import { parseEntities } from '../room-records';
import { QUEST_ROOMS } from './quest-rooms.constants';
import type { GbaQuestRoom } from './quest-source.type';

const extractQuestRooms = (rom: GbaRomReader): GbaQuestRoom[] => QUEST_ROOMS.map(({ room, hostedTypes }) => {
  const list = parseEntities(rom, readRoomPointer(rom, ENTITY_POINTER_TABLE, room));
  if (!hostedTypes.every(type => list.records.some(record => record.type === type))) {
    throw new Error(`Room 0x${room.toString(16)} does not hold its quest person`);
  }
  return { room, sortMode: list.sortMode, hostedTypes: [...hostedTypes], records: list.records.map(record => record.nativeBytes) };
});

export { extractQuestRooms };
