/* @layer shared-game @kind constants */
import { ITEM } from '../../../item-ids';
import { REGION } from '../../../region-ids.constants';
import {
  allOf, always, anyOf, canCollect, canReach, hasBigKey, hasKeys, never, placedAt,
} from '../../combinators';
import { kill, killStart } from '../../helper-rules';
import { byStart } from './by-start';
import type { RuleEntry } from '../../rule-entry.type';

const HYRULE_KEY = ITEM.smallKeyHyruleCastle;

const AFTER_THE_RESCUE = byStart(canReach(REGION.sanctuary));

const OPEN_BASEMENT = anyOf(
  hasKeys(HYRULE_KEY, 3),
  allOf(placedAt('check-110', HYRULE_KEY), hasKeys(HYRULE_KEY, 2)),
);

const STANDARD_RULES: readonly RuleEntry[] = [
  {
    kind: 'exit', target: 'Throne Room', mode: 'set',
    rule: byStart(canCollect('check-102')),
  },
  { kind: 'exit', target: 'Hyrule Castle Exit (East)', mode: 'set', rule: AFTER_THE_RESCUE },
  { kind: 'exit', target: 'Hyrule Castle Exit (West)', mode: 'set', rule: AFTER_THE_RESCUE },
  { kind: 'exit', target: 'Links House Exit', mode: 'set', rule: AFTER_THE_RESCUE },
  { kind: 'exit', target: 'Sanctuary S&Q', mode: 'set', rule: AFTER_THE_RESCUE },
  { kind: 'exit', target: 'Uncle S&Q', mode: 'set', rule: byStart(always, never) },
  {
    kind: 'location', target: 'check-109', mode: 'set',
    rule: byStart(allOf(hasKeys(HYRULE_KEY, 1), killStart(2)), allOf(OPEN_BASEMENT, kill(2))),
  },
  {
    kind: 'location', target: 'check-100', mode: 'set',
    rule: byStart(allOf(hasKeys(HYRULE_KEY, 1), killStart(1)), allOf(OPEN_BASEMENT, kill(1))),
  },
  { kind: 'location', target: 'check-108', mode: 'set', rule: byStart(killStart(1), kill(1)) },
  {
    kind: 'location', target: 'check-111', mode: 'set',
    rule: byStart(hasKeys(HYRULE_KEY, 2), allOf(hasKeys(HYRULE_KEY, 4), kill(1))),
  },
  {
    kind: 'location', target: 'check-102', mode: 'set',
    rule: byStart(
      allOf(hasKeys(HYRULE_KEY, 2), hasBigKey(ITEM.bigKeyHyruleCastle)),
      allOf(hasKeys(HYRULE_KEY, 4), hasBigKey(ITEM.bigKeyHyruleCastle)),
    ),
  },
  {
    kind: 'location', target: 'check-110', mode: 'set',
    rule: byStart(allOf(hasKeys(HYRULE_KEY, 3), killStart(1)), allOf(hasKeys(HYRULE_KEY, 3), kill(1))),
  },
];

export { STANDARD_RULES };
