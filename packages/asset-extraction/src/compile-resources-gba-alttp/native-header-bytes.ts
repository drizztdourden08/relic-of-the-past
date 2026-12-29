/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import { EXTRA_DUNGEON_PALINFO } from '../extensions/second-cartridge-palette';
import { AUX_TILE_THEME } from '../sources/gba-alttp';
import { assertTravelStaysInDungeon } from './assert-travel-stays-in-dungeon';
import {
  CARTRIDGE_WATER_EFFECT,
  EFFECT_BYTE,
  ENGINE_EFFECT_COUNT,
  ENGINE_EFFECT_FLOWING_WATER,
  FADE_BYTE,
  FADE_FLAG,
  HEADER_LIGHTS_OUT,
} from './compile-resources-gba-alttp.constants';
import { engineLayerByte } from './engine-layer-byte';

const nativeHeaderBytes = (room: DungeonRoomRecord, rooms: ReadonlySet<number>): Buffer => {
  const bytes = Buffer.from(room.header.nativeBytes);
  const nativeEffect = bytes.readUInt8(EFFECT_BYTE);
  const water = nativeEffect === CARTRIDGE_WATER_EFFECT;
  if (water) bytes[EFFECT_BYTE] = ENGINE_EFFECT_FLOWING_WATER;
  else if (nativeEffect >= ENGINE_EFFECT_COUNT) bytes[EFFECT_BYTE] = 0;
  if (bytes.readUInt8(0) & HEADER_LIGHTS_OUT) bytes[FADE_BYTE] = bytes.readUInt8(FADE_BYTE) | FADE_FLAG;
  bytes[0] = engineLayerByte(bytes.readUInt8(0), water);

  bytes[1] = EXTRA_DUNGEON_PALINFO;
  bytes[2] = AUX_TILE_THEME;
  assertTravelStaysInDungeon(bytes, room.id, rooms);
  return bytes;
};

export { nativeHeaderBytes };
