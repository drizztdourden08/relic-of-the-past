/* @layer bridge-wasm @kind constants */
import type { ItemId, Requirement } from '@rotp/game-data';
import type { BirdWays } from './route.type';

const ITEM = {
  hammer: 'item-010',
  hookshot: 'item-011',
  lamp: 'item-019',
  mirror: 'item-027',
  gloves: 'item-028',
  mitts: 'item-029',
  book: 'item-030',
  flippers: 'item-031',
  pearl: 'item-032',
  bombs: 'item-041',
  flute: 'item-075',
  boots: 'item-076',
  cape: 'item-026',
  cane: 'item-022',
  sword: 'item-074',
  fairy: 'item-062',
} as const;

const BARRIER_BROKEN = 'check-314';
const AGAHNIM_BEATEN = 'check-329';

const BEAM_SWORDS = ['item-002', 'item-003', 'item-004'] as const;

const has = (itemId: `item-${string}`): Requirement => ({ itemId });

const ITEM_NEEDS: Readonly<Record<string, Requirement>> = {
  'rock': { anyOf: [has(ITEM.gloves), has(ITEM.mitts)] },
  'dark-rock': has(ITEM.mitts),
  'peg': has(ITEM.hammer),
  'swim': has(ITEM.flippers),
  'hookshot': has(ITEM.hookshot),
  'mirror': has(ITEM.mirror),
  'bombs': has(ITEM.bombs),
  'boots': has(ITEM.boots),
  'book': has(ITEM.book),
  'cape': has(ITEM.cape),
  'cane': has(ITEM.cane),
  'barrier': { anyOf: [{ checkId: BARRIER_BROKEN }, { checkId: AGAHNIM_BEATEN }, has(ITEM.cape), ...BEAM_SWORDS.map(has)] },
  'bombs-or-boots': { anyOf: [has(ITEM.bombs), has(ITEM.boots)] },
  'bomb-throw': has(ITEM.bombs),
  'sword': { anyOf: [has(ITEM.sword), ...BEAM_SWORDS.map(has)] },
  'fairy': has(ITEM.fairy),
};

const HANDS = 'hands';
const DEED = 'deed';
const GUESS = 'guess';
const ALONE = 'alone';
const ORNAMENT = 'ornament';
const RABBIT = 'rabbit';

const NEED_PREFIX = {
  door: 'door:',
  event: 'event:',
  later: 'later:',
  done: 'done:',
  came: 'came:',
  bit: 'bit:',
  stage: 'stage:',
  before: 'before:',
  money: 'money:',
  trick: 'trick:',
} as const;

const RABBIT_PREFIXES: readonly string[] = [
  NEED_PREFIX.door, NEED_PREFIX.came, NEED_PREFIX.bit, NEED_PREFIX.stage, NEED_PREFIX.before,
];

const SWIM = 'swim';
const SMALL_KEY = 'small-key';
const BIG_KEY = 'big-key';
const ONE_SIDED = 'one-sided';
const ROOM_DOORS: ReadonlySet<string> = new Set(['shutter', 'trap']);

const WALL_BREAKERS: Readonly<Record<string, readonly ItemId[]>> = {
  bombable: [ITEM.bombs],
  breakable: [ITEM.bombs, ITEM.boots],
  blasted: [],
};

const NEED_COST: Readonly<Record<string, number>> = {
  'hands': 6, 'rock': 8, 'dark-rock': 10, 'peg': 6, 'bombs': 20, 'boots': 10, 'bombs-or-boots': 10, 'book': 30, 'deed': 120, 'guess': 5000, 'hookshot': 6,
};
const EVENT_COST = 12;
const DOOR_COST = 12;
const KEY_COST = 400;
const TRICK_COST = 1500;

const MIRROR_COST = 90;
const FLUTE_COST = 120;

const BY_MIRROR = -1;
const BY_FLUTE = -2;

const FIRST_SPECIAL_AREA = 0x80;
const ORIGINAL_BIRD: BirdWays = { fromLight: [0, 1, 2, 3, 4, 5, 6, 7], fromDark: [], hearsRabbit: false };

const NEAR_STEPS: readonly number[] = [-3, -2, -1, 0, 1, 2, 3];
const FLOOR_GAP = 6;
const NOT_REACHED = 0xffffffff;
const SHUT = -1;
const BOMBED_FLOOR = 'bombs';

export {
  ALONE, BIG_KEY, BOMBED_FLOOR, BY_FLUTE, BY_MIRROR, DEED, DOOR_COST, EVENT_COST, FIRST_SPECIAL_AREA, FLOOR_GAP, FLUTE_COST, GUESS, HANDS, ITEM, ITEM_NEEDS, KEY_COST,
  MIRROR_COST, NEAR_STEPS, NEED_COST, NEED_PREFIX, NOT_REACHED, ONE_SIDED, ORIGINAL_BIRD, ORNAMENT, RABBIT, RABBIT_PREFIXES, ROOM_DOORS, SHUT, SMALL_KEY, SWIM, TRICK_COST, WALL_BREAKERS,
};
