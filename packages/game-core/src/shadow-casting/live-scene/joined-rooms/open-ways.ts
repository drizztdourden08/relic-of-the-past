/* @layer bridge-wasm @kind logic */
import { SCREEN_TILES } from '../../core-frame/core-frame.constants';
import type { CoreRoom } from '../../core-frame';
import { WAY_KINDS } from './joined-rooms.constants';
import { DOOR } from './open-ways.constants';
import type { DoorLane, RoomWay } from './joined-rooms.type';

const isOpen = (kind = 0): boolean => kind >= WAY_KINDS.first && kind < WAY_KINDS.end;

const laneOf = (kinds: Uint8Array, lane: DoorLane, cross: number): RoomWay[] => {
  const { edge, depth, sign, vertical, stride, shutter, floor } = lane;
  const cellAt = (axis: number): number => cross + (axis - depth) * stride;
  const cells: number[] = [], behind: number[] = [];
  const throughShutter = (axis: number): boolean => shutter && (axis - (sign < 0 ? depth + 1 : depth)) * sign >= 0;
  for (let axis = edge; Math.abs(edge - axis) < DOOR.maxDepth; axis -= sign) {
    const cell = cellAt(axis);
    if (!isOpen(kinds[floor + cell]) && !throughShutter(axis)) break;
    cells.push(cell);
    if ((axis - depth) * sign > DOOR.shownDepth) behind.push(cell);
  }
  return cells.length ? [{ cells, behind, before: [cellAt(edge - cells.length * sign)], vertical, shutterCells: shutter ? [cross, cross + stride] : [] }] : [];
};

const isShutter = (type: number): boolean => type === DOOR.twoWayShutter || type === DOOR.shutter;

const openWays = (room: Pick<CoreRoom, 'kinds' | 'doorTypes' | 'doorDirections' | 'doorAddresses'>): readonly RoomWay[] => {
  const kinds = room.kinds(), ways: RoomWay[] = [];
  const pathsOf = (slot: number, address: number): RoomWay[] => {
    const start = (address & DOOR.cellMask) >> 1, dir = Number(room.doorDirections[slot]) & 3;
    const vertical = dir < 2, stride = vertical ? SCREEN_TILES : 1, across = vertical ? 1 : SCREEN_TILES;
    const floor = (address & DOOR.lowerFloor) ? SCREEN_TILES * SCREEN_TILES : 0;
    const center = start + SCREEN_TILES + 1, attr = kinds[floor + center];
    const type = Number(room.doorTypes[slot]) & 0xfe;
    const shutter = attr === DOOR.closed + slot && isShutter(type);
    if (!shutter && !isOpen(attr)) return [];
    const depth = vertical ? Math.floor(center / SCREEN_TILES) : center % SCREEN_TILES;
    const sign = dir % 2 === 0 ? -1 : 1;
    const edge = depth - depth % DOOR.quarter + (sign > 0 ? DOOR.quarter - 1 : 0);
    const lane = { edge, depth, sign, vertical, stride, shutter, floor };
    return [...laneOf(kinds, lane, center), ...laneOf(kinds, lane, center + across)];
  };
  for (const [slot, address] of room.doorAddresses.entries()) if (address) ways.push(...pathsOf(slot, address));
  return ways;
};

export { openWays };
