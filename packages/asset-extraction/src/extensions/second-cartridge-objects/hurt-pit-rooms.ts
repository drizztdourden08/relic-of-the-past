/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { bankedRoomId } from '../second-cartridge-bank';
import {
  BASE_HURT_PIT_ROOMS, HURT_PIT_ROOMS, HURT_PIT_ROOM_TABLE, WORD_BYTES,
} from './second-cartridge-objects.constants';

const hurtPitRooms = (rom: GbaRomReader): number[] => {
  const rooms: number[] = [];
  for (let index = BASE_HURT_PIT_ROOMS; index < HURT_PIT_ROOMS; index++) {
    rooms.push(bankedRoomId(rom.romWord(HURT_PIT_ROOM_TABLE + index * WORD_BYTES)));
  }
  return rooms;
};

export { hurtPitRooms };
