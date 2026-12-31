/* @layer shared-game @kind constants */
import type { CheckId } from '@rotp/game-data';
import { ITEM } from '../item-ids';
import { always, hasItem } from '../rules/combinators';
import { BOMBS_HELD_CHECK } from './bombs-record.constants';
import type { Rule } from '../world.type';

const UNJUDGED_STEPS: ReadonlyMap<CheckId, Rule> = new Map([
  ['check-332', hasItem(ITEM.moonPearl)],
  ['check-333', hasItem(ITEM.moonPearl)],
  [BOMBS_HELD_CHECK, always],
]);

export { UNJUDGED_STEPS };
