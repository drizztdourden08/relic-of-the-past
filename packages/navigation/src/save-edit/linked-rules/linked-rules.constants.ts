/* @layer bridge-wasm @kind constants */
import { OW_EVENT_BASE, SRM_EVENT_LEDGER, blockOffsetOf } from '@rotp/game-core';
import { getCheck } from '@rotp/game-data';
import { BIT_INDEX_MASK, BIT_INDEX_SHIFT } from '../writers/writers.constants';

const STORY_OFFSET = 0x3c5;
const DARK_WORLD_OFFSET = 0x3ca;
const SWORD_OFFSET = 0x359;
const PENDANTS_OFFSET = 0x374;
const HEALTH_CAPACITY_OFFSET = 0x36c;

const AGAHNIM_BEATEN_STEP = 3;
const AGAHNIM_AREA_OFFSET = OW_EVENT_BASE + 0x02;
const AGAHNIM_AREA_BIT = 0x20;
const DARK_WORLD_BIT = 0x40;
const AGAHNIM_EVENT_BIT = getCheck('check-393').gameId.eventBit ?? 0;
const AGAHNIM_LEDGER_OFFSET = blockOffsetOf(SRM_EVENT_LEDGER) + (AGAHNIM_EVENT_BIT >> BIT_INDEX_SHIFT);
const AGAHNIM_LEDGER_BIT = 1 << (AGAHNIM_EVENT_BIT & BIT_INDEX_MASK);

const PEDESTAL_AREA = 0x80;
const PEDESTAL_OFFSET = OW_EVENT_BASE + PEDESTAL_AREA;
const PEDESTAL_BIT = 0x40;
const MASTER_SWORD = 2;
const ALL_PENDANTS = 0x07;

const PEDESTAL_FIELD_ID = `overworld.${PEDESTAL_AREA}`;
const HEALTH_FIELD_ID = 'counter.health';
const LEDGER_FIELD_PREFIX = 'hook.event-ledger.';

const SWORD_WITHOUT_PENDANTS = 'save-studio-story:warning.sword-without-pendants';
const ABOVE_CAPACITY = 'save-studio-story:warning.health-above-capacity';
const FOLLOWER_WITHOUT_EVENT = 'save-studio-world:follower.warning.text';
const PRIZE_WITHOUT_BOSS = 'save-studio-dungeons:warning.prize-without-boss';
const CLEAR_LABEL_KEY = 'save-studio-changes:change.clear';

export {
  ABOVE_CAPACITY, AGAHNIM_AREA_BIT, AGAHNIM_AREA_OFFSET, AGAHNIM_BEATEN_STEP, AGAHNIM_LEDGER_BIT, AGAHNIM_LEDGER_OFFSET, ALL_PENDANTS,
  CLEAR_LABEL_KEY, DARK_WORLD_BIT, DARK_WORLD_OFFSET, FOLLOWER_WITHOUT_EVENT, HEALTH_CAPACITY_OFFSET, HEALTH_FIELD_ID,
  LEDGER_FIELD_PREFIX, MASTER_SWORD, PEDESTAL_BIT, PEDESTAL_FIELD_ID, PEDESTAL_OFFSET, PENDANTS_OFFSET, PRIZE_WITHOUT_BOSS, STORY_OFFSET,
  SWORD_OFFSET, SWORD_WITHOUT_PENDANTS,
};
