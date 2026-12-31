/* @layer shared-logic @kind constants */
import type { RoomPlace, TilePart } from './room-places.type';

const WEST: TilePart = [0, 0, 32, 64];
const EAST: TilePart = [32, 0, 64, 64];

const ROOM_PLACES: Readonly<Record<number, readonly RoomPlace[]>> = {
  0x11: [{ screenId: 'screen-102', part: WEST }, { screenId: 'screen-105' }],
  0x2f: [{ screenId: 'screen-224', part: [20, 48, 32, 64] }, { screenId: 'screen-221', part: [0, 36, 32, 64] }, { screenId: 'screen-224' }],
  0x55: [{ screenId: 'screen-171' }],
  0xe1: [{ screenId: 'screen-176', part: [0, 0, 64, 29] }, { screenId: 'screen-175' }],
  0xe2: [{ screenId: 'screen-225', part: [42, 28, 64, 64] }, { screenId: 'screen-226' }],
  0xe3: [{ screenId: 'screen-182', part: [0, 28, 26, 64] }, { screenId: 'screen-181' }],
  0xef: [{ screenId: 'screen-164', part: [32, 0, 64, 42] }, { screenId: 'screen-459' }],
  0xfd: [{ screenId: 'screen-194', part: [0, 40, 64, 64] }, { screenId: 'screen-195' }],
  0xff: [{ screenId: 'screen-213', part: [0, 0, 32, 32] }, { screenId: 'screen-173' }],
  0x101: [{ screenId: 'screen-207', part: WEST }, { screenId: 'screen-208' }],
  0x103: [{ screenId: 'screen-211', part: EAST }, { screenId: 'screen-202', part: [0, 0, 32, 21] }, { screenId: 'screen-203' }],
  0x106: [{ screenId: 'screen-470', part: WEST }, { screenId: 'screen-473' }],
  0x107: [{ screenId: 'screen-165', part: WEST }, { screenId: 'screen-212' }],
  0x10c: [{ screenId: 'screen-487', part: WEST }, { screenId: 'screen-186' }],
  0x10e: [{ screenId: 'screen-485', part: WEST }, { screenId: 'screen-479' }],
  0x10f: [
    { screenId: 'screen-475', door: 0x42 },
    { screenId: 'screen-482', door: 0x58 },
    { screenId: 'screen-478', door: 0x56 },
    { screenId: 'screen-483', door: 0x75 },
  ],
  0x112: [{ screenId: 'screen-471', part: WEST }, { screenId: 'screen-214', door: 0x35 }, { screenId: 'screen-453', door: 0x45 }],
  0x114: [{ screenId: 'screen-218', part: WEST }, { screenId: 'screen-467' }],
  0x115: [
    { screenId: 'screen-217', part: WEST },
    { screenId: 'screen-456', door: 0x70 },
    { screenId: 'screen-197', door: 0x2e },
    { screenId: 'screen-188', door: 0x34 },
    { screenId: 'screen-461', door: 0x6e },
    { screenId: 'screen-454', door: 0x43 },
    { screenId: 'screen-187', door: 0x3a },
    { screenId: 'screen-462', door: 0x77 },
  ],
  0x11b: [{ screenId: 'screen-167', part: WEST }, { screenId: 'screen-172' }],
  0x11c: [{ screenId: 'screen-466', part: WEST }, { screenId: 'screen-481' }],
  0x11e: [{ screenId: 'screen-159', part: WEST }, { screenId: 'screen-455' }],
  0x11f: [{ screenId: 'screen-177', part: WEST }, { screenId: 'screen-199' }],
  0x120: [{ screenId: 'screen-174', part: WEST }, { screenId: 'screen-228' }],
  0x122: [{ screenId: 'screen-480', part: EAST }, { screenId: 'screen-183', door: 0x11 }, { screenId: 'screen-184', door: 0x35 }],
  0x124: [{ screenId: 'screen-158', part: WEST }, { screenId: 'screen-169' }],
  0x125: [{ screenId: 'screen-161', part: WEST }, { screenId: 'screen-477' }],
  0x126: [{ screenId: 'screen-168', part: EAST }, { screenId: 'screen-196', door: 0x2b }, { screenId: 'screen-460', door: 0x6b }],
};

const FOOT = { x: 8, y: 12 } as const;
const ROOM_PX = 512;
const ROOMS_IN_ROW = 16;
const TILE_PX = 8;

export { FOOT, ROOMS_IN_ROW, ROOM_PLACES, ROOM_PX, TILE_PX };
