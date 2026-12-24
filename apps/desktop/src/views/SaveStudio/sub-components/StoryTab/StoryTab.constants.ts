/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { ITEM_GROUP_IDS } from '@rotp/game-data';
import type { EventGroup } from '@rotp/game-data';
import type { StoryGroup } from './StoryTab.type';

const STORY_TAB_ID = 'story';

const STORY_TAB_ORDER = 3;

const STORY_GROUPS: readonly StoryGroup[] = ['all', 'story', 'dungeon', 'area', 'held', 'fairy', 'other'];

const GROUP_KEYS: Record<StoryGroup, MessageKey> = {
  all: 'save-studio-story:group.all',
  story: 'save-studio-story:group.story',
  dungeon: 'save-studio-story:group.dungeon',
  area: 'save-studio-story:group.area',
  held: 'save-studio-story:group.held',
  fairy: 'save-studio-story:group.fairy',
  other: 'save-studio-story:group.other',
};

const TAB_GROUP: Record<EventGroup, Exclude<StoryGroup, 'all'>> = {
  story: 'story', dungeon: 'dungeon', area: 'area', held: 'held', fairy: 'fairy', combined: 'other', status: 'other',
};

const FILL_KEY: MessageKey = 'save-studio-story:change.fill';

const UP_TO_KEY: MessageKey = 'save-studio-story:change.up-to';

const NEEDS_NOTHING_KEY: MessageKey = 'save-studio-story:needs.nothing';

const NEEDS_NEVER_KEY: MessageKey = 'save-studio-story:needs.never';

const NEEDS_COUNT_KEY: MessageKey = 'save-studio-story:needs.count';

const COUNT_KEYS: Partial<Record<string, MessageKey>> = {
  [ITEM_GROUP_IDS.Bottles]: 'save-studio-story:needs.bottles',
  [ITEM_GROUP_IDS.Crystals]: 'save-studio-story:needs.crystals',
  [ITEM_GROUP_IDS.Pendants]: 'save-studio-story:needs.pendants',
};

const NEEDS_LEFT_KEY: MessageKey = 'save-studio-story:needs.left';

const NEEDS_OR_KEY: MessageKey = 'save-studio-story:needs.or';

const ALL_SEPARATOR = ', ';

export {
  ALL_SEPARATOR, COUNT_KEYS, FILL_KEY, GROUP_KEYS, NEEDS_COUNT_KEY, NEEDS_LEFT_KEY, NEEDS_NEVER_KEY, NEEDS_NOTHING_KEY, NEEDS_OR_KEY,
  STORY_GROUPS, STORY_TAB_ID, STORY_TAB_ORDER, TAB_GROUP, UP_TO_KEY,
};
