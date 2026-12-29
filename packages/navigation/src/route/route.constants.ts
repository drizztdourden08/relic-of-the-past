/* @layer bridge-wasm @kind constants */
import type { Requirement } from '@rotp/game-data';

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
  'barrier': { anyOf: [{ checkId: BARRIER_BROKEN }, { checkId: AGAHNIM_BEATEN }, has(ITEM.cape), ...BEAM_SWORDS.map(has)] },
  'bombs-or-boots': { anyOf: [has(ITEM.bombs), has(ITEM.boots)] },
};

const HANDS = 'hands';
const DEED = 'deed';
const DOOR_PREFIX = 'door:';
const EVENT_PREFIX = 'event:';
const LATER_PREFIX = 'later:';
const DONE_PREFIX = 'done:';

const CAME_PREFIX = 'came:';

const BIT_PREFIX = 'bit:';

const SMALL_KEY = 'small-key';
const BIG_KEY = 'big-key';
const BOMBABLE = 'bombable';

const NEED_COST: Readonly<Record<string, number>> = {
  'hands': 6, 'rock': 8, 'dark-rock': 10, 'peg': 6, 'bombs': 20, 'boots': 10, 'bombs-or-boots': 10, 'book': 30, 'deed': 120, 'hookshot': 6,
};
const EVENT_COST = 12;
const DOOR_COST = 12;
const KEY_COST = 400;

const MIRROR_COST = 90;
const FLUTE_COST = 120;

const BY_MIRROR = -1;
const BY_FLUTE = -2;

export {
  BIG_KEY, BIT_PREFIX, BOMBABLE, BY_FLUTE, BY_MIRROR, CAME_PREFIX, DEED, DONE_PREFIX, DOOR_COST, DOOR_PREFIX, EVENT_COST, EVENT_PREFIX, FLUTE_COST, HANDS, ITEM, ITEM_NEEDS,
  KEY_COST, LATER_PREFIX, MIRROR_COST, NEED_COST, SMALL_KEY,
};
