/* @layer shared-asset-extraction @kind logic */
import { bankedRoomId } from '../second-cartridge-bank';
import {
  CAMERA_FLAG_Y, CAMERA_RECORD_BYTES, CAMERA_Y_MAX_OFFSET, CAMERA_Y_MIN_OFFSET, ROOMS_PER_GRID_ROW, ROOM_PIXELS,
} from './second-cartridge-chambers.constants';
import { CHAMBER_CAMERA_Y } from './side-chambers.constants';
import type { SideChamber } from './second-cartridge-chambers.type';

const chamberCamera = ({ id }: SideChamber): Buffer => {
  const y = Math.floor(bankedRoomId(id) / ROOMS_PER_GRID_ROW) * ROOM_PIXELS + CHAMBER_CAMERA_Y;
  const record = Buffer.alloc(CAMERA_RECORD_BYTES);
  record.writeUInt16LE(CAMERA_FLAG_Y);
  record.writeUInt16LE(y, CAMERA_Y_MIN_OFFSET);
  record.writeUInt16LE(y, CAMERA_Y_MAX_OFFSET);
  return record;
};

export { chamberCamera };
