/* @layer bridge-wasm @kind constants */
import type { ConnectionSide, TileReq } from '@rotp/game-data';
import type { SimDoor } from '../simulation/types/interactable.type';
import type { HandExitState, WalkDirection } from './hand-play.type';

const GRID = 64;
const TILE_PX = 8;
const HITBOX_TOP_PX = 8;

const SCREEN_SHIFT = 9;
const SCREEN_MASK = 7;
const SCREEN_ROW_SHIFT = 3;

const WORLD_BITS = 0xc0;

const ENTRANCE_ORIGIN = 'ow-entrance';
const ENTRANCE_BACKS: readonly number[] = [3, 4, 5, 6];
const STAND_BACKS: readonly number[] = [3, 4, 5, 6, 2, 1, 0];
const STAND_SIDES = [0, 1, -1] as const;
const STAND_RING = 4;
const DOOR_RING = 4;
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
  'normal': 'open',
  'small-key': 'locked-small-key',
  'big-key': 'locked-big-key',
  'bombable': 'bombable',
  'shutter': 'shutter',
  'switch': 'switch-door',
  'trap': 'trap-door',
};

const DOOR_ORIGINS: readonly string[] = ['room-door', 'room-doorway', 'room-border'];

const GLOVE_ITEMS: readonly TileReq[] = ['lift.2', 'lift.3'];

const SLOT_ITEMS: ReadonlyArray<{ slot: number; item: TileReq }> = [
  { slot: 2, item: 'hookshot' },
  { slot: 3, item: 'bombs' },
  { slot: 11, item: 'hammer' },
];

const NEIGHBOUR_STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;

export {
  DOOR_ORIGINS, DOOR_RING, DOOR_STATES, ENTRANCE_BACKS, ENTRANCE_ORIGIN, GLOVE_ITEMS, GRID, HITBOX_TOP_PX, HOP_STEPS,
  NEIGHBOUR_STEPS, SCREEN_MASK, SCREEN_ROW_SHIFT, SCREEN_SHIFT, SIDE_WALK, SLOT_ITEMS, STAND_BACKS, STAND_RING,
  STAND_SIDES, TILE_PX, UNREACHED, WALK_STEP, WORLD_BITS,
};
