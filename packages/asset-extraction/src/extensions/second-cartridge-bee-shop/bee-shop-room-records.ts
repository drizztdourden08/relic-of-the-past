/* @layer shared-asset-extraction @kind logic */
import { wordsToBuffer } from '../../compile-resources-gba-alttp/words-to-buffer';
import type { GbaRomReader } from '../../rom/gba-rom';
import { readRoomDoors } from '../../sources/gba-alttp/dungeon-source/read-room-doors';
import { objectStreamRecord } from '../second-cartridge-objects';
import { BEE_SHOP_ROOM, DOOR_LIST_END_BYTES } from './bee-shop.constants';

const beeShopRoomRecords = (rom: GbaRomReader): [stream: Buffer, doors: Buffer] => {
  const objects = objectStreamRecord(rom, BEE_SHOP_ROOM);
  const doors = Buffer.concat([wordsToBuffer(Uint16Array.from(readRoomDoors(rom, BEE_SHOP_ROOM))), Buffer.from(DOOR_LIST_END_BYTES)]);
  return [Buffer.concat([objects.subarray(0, objects.length - DOOR_LIST_END_BYTES.length), doors]), doors];
};

export { beeShopRoomRecords };
