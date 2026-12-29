/* @layer renderer-lib @kind constants */
import type { MapDoor } from '@rotp/game-data';
import type { MapDoorwayKind } from '@app/compounds/HudMap';
import type { MapSignGroup } from './map-view.type';

const FIRST_CHEST_BIT = 0x10;

const HALF_ROOM = 32;

const WHOLE_ROOM = 64;

const PAGE_SIGNS: ReadonlySet<MapSignGroup> = new Set(['doors', 'stairs', 'chests']);

const BOSS_BEATEN = 0x800;

const NO_PALACE = 0xff;

const SAME_SPOT = 2;

const CELL_PX = 8;

const HERO_MIDDLE = { x: 8, y: 16 };

const TURNS: readonly number[] = [0, 180, 270, 90];

const ROOMS_PER_ROW = 16;

const SCREENS_PER_ROW = 8;

const DRAWN_AS: Readonly<Record<MapDoor['kind'], MapDoorwayKind>> = {
  open: 'open', exit: 'open', 'small-key': 'small-key', 'big-key': 'big-key', shutter: 'shutter', trap: 'shutter',
  bombable: 'broken', dash: 'broken', exploding: 'broken',
};

const LOOK_MS = 150;

const FIRST_DOOR_BIT = 0x8000;

const LEAST_CELLS = 2;

const DOOR_RANKS: Readonly<Record<MapDoorwayKind, number>> = {
  open: 0, broken: 1, shutter: 1, 'small-key': 2, 'big-key': 3, stairs: 4, entry: 5,
};

const UNLOCKED_RANK = 4;

const ROOM_PX = 512;

const NEAR_ROOM_PX = 64;

export {
  BOSS_BEATEN, CELL_PX, DOOR_RANKS, DRAWN_AS, FIRST_CHEST_BIT, FIRST_DOOR_BIT, HALF_ROOM, HERO_MIDDLE, LEAST_CELLS, LOOK_MS,
  NEAR_ROOM_PX, NO_PALACE, PAGE_SIGNS, ROOMS_PER_ROW, ROOM_PX, SAME_SPOT, SCREENS_PER_ROW, TURNS, UNLOCKED_RANK, WHOLE_ROOM,
};
