/* @layer shared-game @kind logic */
import { STORY_EVENT } from '../events';
import { ITEM } from '../item-ids';
import { hasItem } from './combinators';
import type { World } from '../world.type';
import type { RuleEntry } from './rule-entry.type';

const weathervaneRulesOf = (world: World): readonly RuleEntry[] =>
  (world.eventsByKey.has(STORY_EVENT.weathervaneOpened)
    ? [{ kind: 'event', target: STORY_EVENT.weathervaneOpened, mode: 'set', rule: hasItem(ITEM.flute) }]
    : []);

export { weathervaneRulesOf };
