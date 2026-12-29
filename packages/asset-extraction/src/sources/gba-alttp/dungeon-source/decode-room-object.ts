/* @layer shared-asset-extraction @kind logic */
import type { GbaRoomObject } from './room-object.type';
import {
  PLAIN_OBJECT_SUBTYPE, SPECIAL_OBJECT_FIRST, SPECIAL_OBJECT_SUBTYPE, WALL_OBJECT_MARK, WALL_OBJECT_SUBTYPE,
} from './room-object.constants';

const decodeRoomObject = (layer: number, bytes: Buffer): GbaRoomObject => {
  const first = bytes.readUInt8(0);
  const second = bytes.readUInt8(1);
  const third = bytes.readUInt8(2);
  if ((first & WALL_OBJECT_MARK) === WALL_OBJECT_MARK) {
    return {
      layer,
      subtype: WALL_OBJECT_SUBTYPE,
      id: third & 0x3f,
      x: ((first & 3) << 4) | (second >>> 4),
      y: ((second & 0xf) << 2) | (third >>> 6),
    };
  }
  if (third >= SPECIAL_OBJECT_FIRST) {
    return {
      layer,
      subtype: SPECIAL_OBJECT_SUBTYPE,
      id: ((third & 7) << 4) | ((second & 3) << 2) | (first & 3),
      x: first >>> 2,
      y: second >>> 2,
    };
  }
  return { layer, subtype: PLAIN_OBJECT_SUBTYPE, id: third, x: first >>> 2, y: second >>> 2 };
};

export { decodeRoomObject };
