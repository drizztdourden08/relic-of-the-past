/* @layer bridge-wasm @kind constants */
import type { ConnectionSide, TileReq } from '@rotp/game-data';
import type { EdgeName } from '../simulator/exit-order';
import type { SimDoor } from '../simulation/types/interactable.type';
import type { HandExitState, SeamSide, WalkDirection } from './hand-play.type';

const GRID = 64;
const QUARTER_STEPS: readonly number[] = [0, 1, 8, 9];
const AREA_SCREENS = 0x80;
const QUARTER_FLOODS = 12;
const SEAM_LANDINGS: readonly SeamSide[] = [
  { edge: 'north', step: -8, row: [62, 63] },
  { edge: 'south', step: 8, row: [0] },
  { edge: 'west', step: -1, col: [62, 63] },
  { edge: 'east', step: 1, col: [0] },
];
const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const ENTRANCE_BACKS: readonly number[] = [3, 4, 5, 6];
const STAND_BACKS: readonly number[] = [3, 4, 5, 6, 2, 1, 0];
const LANE_BACKS: readonly number[] = [2, 3];
const STAND_SIDES: readonly number[] = [0, 1, -1];
const LANE_CENTRE: readonly number[] = [0];
const STAND_RING = 4;
const DOOR_RING = 3;
const DOOR_SPAN = 4;
const DOOR_DEPTH = 9;
const DOOR_BACKS: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const FIRM_TESTS = 1;
const OUTER_BAND_NEAR = 16;
const OUTER_BAND_FAR = 48;
const HALF_ROOM = 32;
const SOUTH_STAIR_BAND = 20;
const HOP_STEPS = 999;
const UNREACHED = 0xffff;

const SIDE_WALK: Readonly<Partial<Record<ConnectionSide, WalkDirection>>> = {
  north: 'up',
  south: 'down',
  west: 'left',
  east: 'right',
};

const WALK_STEP: Readonly<Record<WalkDirection, { row: number; col: number }>> = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

const DOOR_STATES: Readonly<Record<SimDoor['kind'], HandExitState>> = {
  'normal': 'blocked',
  'small-key': 'locked-small-key',
  'big-key': 'locked-big-key',
  'bombable': 'bombable',
  'shutter': 'shutter',
  'switch': 'switch-door',
  'trap': 'trap-door',
};

const DOOR_NEEDS: Readonly<Record<SimDoor['kind'], readonly string[]>> = {
  'normal': ['door-open'],
  'small-key': ['small-key'],
  'big-key': ['big-key'],
  'bombable': ['bombs'],
  'shutter': ['shutter-event'],
  'switch': ['switch'],
  'trap': ['trap-door-event'],
};

const DOOR_SIDE: Readonly<Record<SimDoor['direction'], EdgeName>> = {
  n: 'north',
  s: 'south',
  w: 'west',
  e: 'east',
};

const DOOR_ORIGINS: readonly string[] = ['room-door', 'room-doorway', 'room-border'];
const DOORWAY_ORIGIN = 'room-doorway';
const EXIT_DOOR_ORIGIN = 'room-door';
const OVERWORLD_EDGE_ORIGIN = 'ow-border';
const ENTRANCE_ORIGIN = 'ow-entrance';
const STAIR_ORIGIN = 'room-stair';
const HOLE_ORIGIN = 'fall-hole';
const TRIGGER_ORIGINS: readonly string[] = [STAIR_ORIGIN, HOLE_ORIGIN];
const FIRM_ORIGINS: readonly string[] = [STAIR_ORIGIN, HOLE_ORIGIN];
const LIFT_NEED = 'lift.';

const GLOVE_ITEMS: readonly TileReq[] = ['lift.2', 'lift.3'];

const SLOT_ITEMS: ReadonlyArray<{ slot: number; item: TileReq }> = [
  { slot: 2, item: 'hookshot' },
  { slot: 3, item: 'bombs' },
  { slot: 11, item: 'hammer' },
];

const NEIGHBOUR_STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;

export {
  AREA_SCREENS, DOORWAY_ORIGIN, DOOR_BACKS, DOOR_DEPTH, DOOR_NEEDS, DOOR_ORIGINS, DOOR_RING, DOOR_SIDE, DOOR_SPAN,
  DOOR_STATES,
  ENTRANCE_BACKS, ENTRANCE_ORIGIN, EXIT_DOOR_ORIGIN, FIRM_ORIGINS, FIRM_TESTS, GLOVE_ITEMS, GRID, HALF_ROOM, HITBOX_TOP_PX,
  HOLE_ORIGIN, HOP_STEPS, LANE_BACKS, LANE_CENTRE, LIFT_NEED, NEIGHBOUR_STEPS, OUTER_BAND_FAR, OUTER_BAND_NEAR,
  OVERWORLD_EDGE_ORIGIN, QUARTER_FLOODS, QUARTER_STEPS, SEAM_LANDINGS,
  SIDE_WALK, SLOT_ITEMS, SOUTH_STAIR_BAND, STAIR_ORIGIN, STAND_BACKS, STAND_RING, STAND_SIDES, TILE_PX,
  TRIGGER_ORIGINS, UNREACHED, WALK_STEP,
};
