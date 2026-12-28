/* @layer renderer-app @kind constants */
import { EVENT_BIT } from '@rotp/game-data';
import type { EventGroup } from '@rotp/game-data';
import type { SplitEventGroup } from './split-text.type';

const SPLIT_GROUP_OF: Partial<Record<EventGroup, SplitEventGroup>> = {
  dungeon: 'prizes',
  held: 'items',
  story: 'story',
  area: 'areas',
  fairy: 'fairies',
};

const SPLIT_GROUP_ORDER: readonly SplitEventGroup[] = ['prizes', 'items', 'story', 'areas', 'fairies', 'manual'];

const PRIZE_BITS: readonly number[] = EVENT_BIT.prizeTaken;

export { PRIZE_BITS, SPLIT_GROUP_OF, SPLIT_GROUP_ORDER };
