/* @layer bridge-wasm @kind constants */
import type { EdgeName } from '../../simulator/exit-order';

const ADDED_ROOMS_FROM = 0x200;
const ADDED_WARP_DOOR_TYPE = 0x10;
const ROOM_BANK_MASK = 0xff00;
const ROOM_STEP: Readonly<Record<EdgeName, number>> = { north: -16, south: 16, west: -1, east: 1 };
const TRAVEL_SLOT: Readonly<Record<EdgeName, number>> = { north: 4, south: 3, west: 3, east: 4 };

export { ADDED_ROOMS_FROM, ADDED_WARP_DOOR_TYPE, ROOM_BANK_MASK, ROOM_STEP, TRAVEL_SLOT };
