/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../rom/gba-rom';
import { bankedRoomId } from '../second-cartridge-bank';
import { SWORD_ROOMS, SWORD_ROOM_TABLE } from './second-cartridge-objects.constants';

const swordRooms = (rom: GbaRomReader): number[] => (
  [...rom.romSlice(SWORD_ROOM_TABLE, SWORD_ROOMS)].map(room => bankedRoomId(room))
);

export { swordRooms };
