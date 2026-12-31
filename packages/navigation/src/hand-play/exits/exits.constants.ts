/* @layer bridge-wasm @kind constants */
import type { WalkCell, WalkEdgeKind, WalkFloor } from '@rotp/game-core';
import type { HandStand, WalkDirection } from '../hand-play.type';
import type { BorderSide } from './exits.type';

const INDOOR_SIDES: readonly BorderSide[] = [
  { side: 'north', walk: 'up', axis: 'row', outer: [2, 1], seam: [2, 1] },
  { side: 'south', walk: 'down', axis: 'row', outer: [60, 61], seam: [60, 61] },
  { side: 'west', walk: 'left', axis: 'col', outer: [1, 0], seam: [1, 0] },
  { side: 'east', walk: 'right', axis: 'col', outer: [61, 62], seam: [61, 62] },
];

const OUTDOOR_SIDES: readonly BorderSide[] = [
  { side: 'north', walk: 'up', axis: 'row', outer: [2, 1], seam: [1, 0] },
  { side: 'south', walk: 'down', axis: 'row', outer: [61, 62], seam: [64, 65] },
  { side: 'west', walk: 'left', axis: 'col', outer: [1, 0], seam: [0, -1] },
  { side: 'east', walk: 'right', axis: 'col', outer: [60, 61], seam: [63, 64] },
];

const SHUT_CELLS: readonly WalkCell[] = ['wall', 'out', 'void'];
const VOID_CORNERS = [{ row: 1, col: 0 }, { row: 1, col: 63 }, { row: 62, col: 0 }, { row: 62, col: 63 }] as const;

const DOOR_KINDS: readonly WalkEdgeKind[] = ['door', 'room', 'leave', 'other'];
const EDGE_WAYS: readonly WalkEdgeKind[] = ['edge', 'room'];
const DOOR_LANE_SLACK = 1;
const DOOR_LENGTH = 3;
const DOOR_FRAME_CELLS = 2;
const STAIR_REACH = 5;
const LEAVE_REACH = 20;
const PIT_REACH = 2;
const FRONT_REACH = 9;
const RING_REACH = 6;

const EXIT_DOOR_TYPES: readonly number[] = [0x06, 0x0a, 0x0c, 0x0e, 0x10, 0x12];
const WARP_DOOR_TYPE = 0x46;
const BLAST_WALL_TYPE = 0x30;
const CRACKED_DOOR_TYPE = 0x2e;
const CURTAIN_DOOR_TYPE = 0x32;
const WATCHED_DOOR_TYPE = 0x1a;

const STANDING_CELLS: readonly WalkCell[] = ['free', 'water'];
const CLEAR_CELLS: readonly WalkCell[] = ['free', 'water', 'doorway', 'stairs', 'slope'];

const FLOORS: readonly WalkFloor[] = [0, 1];
const OTHER_WORLD = 0x40;
const WHIRL_WIDE_PX = 16;
const WHIRL_HIGH_PX = 12;
const WHIRL_RISE_PX = 8;
const WHIRL_REACH_PX = 40;
const WHIRL_LANE_PX = 4;
const WHIRL_WALKS: readonly WalkDirection[] = ['up', 'down', 'left', 'right'];
const BACK_ROOM = 0x1ff;
const SPECIAL_FROM = 0x180;
const SPECIAL_PLACES: Readonly<Record<number, { overworld: number; name: string | null }>> = {
  0x180: { overworld: 0x80, name: null },
  0x181: { overworld: 0x80, name: 'the camp under the bridge' },
  0x182: { overworld: 0x81, name: null },
  0x189: { overworld: 0x88, name: null },
};
const MAT_PX = 16;
const DOORSTEP_PX = 24;
const SHELF_WIDE_PX = 16;
const SHELF_HIGH_PX = 32;
const FEET_PX = 7;

const TABLE_REACH: Readonly<Record<string, number>> = {
  'room-door': LEAVE_REACH,
  'exit-table': LEAVE_REACH * 4,
  'room-stair': STAIR_REACH,
  'room-border': STAIR_REACH,
  'warp-slot': STAIR_REACH,
};

const NO_STAND: HandStand = {
  standTile: null, standPosition: null, standFloor: null, reachable: false, needsLedgeHop: false, steps: null,
};

export {
  BACK_ROOM, BLAST_WALL_TYPE, CLEAR_CELLS, CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE, DOOR_FRAME_CELLS, DOOR_KINDS, DOOR_LANE_SLACK, DOOR_LENGTH, EDGE_WAYS,
  DOORSTEP_PX, EXIT_DOOR_TYPES, FEET_PX, FLOORS, FRONT_REACH, INDOOR_SIDES, MAT_PX, NO_STAND, OTHER_WORLD, OUTDOOR_SIDES, PIT_REACH,
  RING_REACH, SHELF_HIGH_PX, SHELF_WIDE_PX, SHUT_CELLS, SPECIAL_FROM, SPECIAL_PLACES, STANDING_CELLS, TABLE_REACH, VOID_CORNERS, WARP_DOOR_TYPE, WATCHED_DOOR_TYPE, WHIRL_HIGH_PX, WHIRL_LANE_PX, WHIRL_REACH_PX,
  WHIRL_RISE_PX, WHIRL_WALKS, WHIRL_WIDE_PX,
};
