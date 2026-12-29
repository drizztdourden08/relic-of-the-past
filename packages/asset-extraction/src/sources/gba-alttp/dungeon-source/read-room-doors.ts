/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { DOOR_LIST_END, DOOR_LIST_LIMIT, DOOR_POINTER_TABLE, DOOR_WORD_BYTES } from './dungeon-source.constants';
import { readRoomPointer } from './read-room-pointer';

const readRoomDoors = (rom: GbaRomReader, roomId: number): number[] => {
  const address = readRoomPointer(rom, DOOR_POINTER_TABLE, roomId);
  const words: number[] = [];
  for (let at = 0; at < DOOR_LIST_LIMIT; at++) {
    const word = rom.romWord(address + at * DOOR_WORD_BYTES);
    if (word === DOOR_LIST_END) return words;
    words.push(word);
  }
  throw new Error(`Door list of room 0x${roomId.toString(16)} has no end marker`);
};

export { readRoomDoors };
