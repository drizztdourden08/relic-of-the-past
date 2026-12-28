/* @layer bridge-wasm @kind constants */
import type { WalkCell, WalkEdgeKind } from '@rotp/game-core';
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
const SMALL_POCKET = 16;

const DOOR_KINDS: readonly WalkEdgeKind[] = ['door', 'room', 'leave', 'other'];
const EDGE_WAYS: readonly WalkEdgeKind[] = ['edge', 'room'];
const DOOR_LANE_SLACK = 1;
const DOOR_LENGTH = 3;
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

const STANDING_CELLS: readonly WalkCell[] = ['free', 'water'];
const CLEAR_CELLS: readonly WalkCell[] = ['free', 'water', 'doorway', 'stairs', 'slope'];

export {
  BLAST_WALL_TYPE, CLEAR_CELLS, CRACKED_DOOR_TYPE, CURTAIN_DOOR_TYPE, DOOR_KINDS, DOOR_LANE_SLACK, DOOR_LENGTH, EDGE_WAYS,
  EXIT_DOOR_TYPES, FRONT_REACH, INDOOR_SIDES, LEAVE_REACH, OUTDOOR_SIDES, PIT_REACH, RING_REACH, SHUT_CELLS, SMALL_POCKET,
  STAIR_REACH, STANDING_CELLS, VOID_CORNERS, WARP_DOOR_TYPE,
};
