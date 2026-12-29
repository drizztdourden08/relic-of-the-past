/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { GbaRoomObject, GbaRoomObjectList } from './room-object.type';
import { decodeRoomObject } from './decode-room-object';
import { readRoomPointer } from './read-room-pointer';
import {
  DOOR_LIST_WORD, LAYER_END_WORD, MARK_BYTES, OBJECT_BYTES, OBJECT_LAYERS, OBJECT_LIMIT, OBJECT_POINTER_TABLE,
  OBJECT_STREAM_HEADER_BYTES,
} from './room-object.constants';

const afterDoorList = (rom: GbaRomReader, start: number): number => {
  for (let at = start; at < start + OBJECT_LIMIT * MARK_BYTES; at += MARK_BYTES) {
    if (rom.romWord(at) === LAYER_END_WORD) return at + MARK_BYTES;
  }
  throw new Error(`Door list at 0x${start.toString(16)} has no end marker`);
};

const readLayer = (rom: GbaRomReader, start: number, layer: number, objects: GbaRoomObject[]): number => {
  let at = start;
  for (let count = 0; count < OBJECT_LIMIT; count++) {
    const mark = rom.romWord(at);
    if (mark === LAYER_END_WORD) return at + MARK_BYTES;
    if (mark === DOOR_LIST_WORD) return afterDoorList(rom, at + MARK_BYTES);
    objects.push(decodeRoomObject(layer, rom.romSlice(at, OBJECT_BYTES)));
    at += OBJECT_BYTES;
  }
  throw new Error(`Object layer at 0x${start.toString(16)} has no end marker`);
};

const readRoomObjects = (rom: GbaRomReader, roomId: number): GbaRoomObjectList => {
  const objects: GbaRoomObject[] = [];
  const start = readRoomPointer(rom, OBJECT_POINTER_TABLE, roomId);
  let at = start + OBJECT_STREAM_HEADER_BYTES;
  for (let layer = 0; layer < OBJECT_LAYERS; layer++) at = readLayer(rom, at, layer, objects);
  return { floor: rom.romByte(start), layout: rom.romByte(start + 1), objects };
};

export { readRoomObjects };
