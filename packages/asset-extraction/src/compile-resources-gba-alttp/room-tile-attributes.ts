/* @layer shared-asset-extraction @kind logic */
import type { DungeonRoomRecord } from '../dungeon/model';
import type { GbaAlttpDungeonSource } from '../sources/gba-alttp';
import { PALACE_BLOCKSET } from '../sources/gba-alttp';

const roomTileAttributes = (source: GbaAlttpDungeonSource, room: DungeonRoomRecord): Buffer => (
  room.header.blockset === PALACE_BLOCKSET ? Buffer.alloc(0) : source.dungeonTileAttributes(room.header.blockset)
);

export { roomTileAttributes };
