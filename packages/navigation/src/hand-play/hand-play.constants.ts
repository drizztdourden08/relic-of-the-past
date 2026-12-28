/* @layer bridge-wasm @kind constants */
import type { ConnectionSide } from '@rotp/game-data';
import type { EdgeName } from '../simulator/exit-order';
import type { SimDoor } from '../simulation/types/interactable.type';
import type { HandExitState, WalkDirection } from './hand-play.type';

const GRID = 64;
const QUARTER_STEPS: readonly number[] = [0, 1, 8, 9];
const AREA_SCREENS = 0x80;
const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const STAND_SIDES: readonly number[] = [0, 1, -1];
const DOOR_SPAN = 4;
const DOOR_DEPTH = 9;
const OUTER_BAND_NEAR = 16;
const OUTER_BAND_FAR = 48;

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

const DOOR_SIDE: Readonly<Record<SimDoor['direction'], EdgeName>> = {
  n: 'north',
  s: 'south',
  w: 'west',
  e: 'east',
};

const HOLE_ORIGIN = 'fall-hole';
const SPECIAL_AREAS_FROM = 0x80;
const ENTRANCE_ORIGIN = 'ow-entrance';

const NEIGHBOUR_STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;

export {
  AREA_SCREENS, DOOR_DEPTH, DOOR_SIDE, DOOR_SPAN, DOOR_STATES, ENTRANCE_ORIGIN, SPECIAL_AREAS_FROM, GRID, HITBOX_TOP_PX, HOLE_ORIGIN, NEIGHBOUR_STEPS, OUTER_BAND_FAR, OUTER_BAND_NEAR, QUARTER_STEPS, SIDE_WALK, STAND_SIDES, TILE_PX, WALK_STEP,
};
