/* @layer shared-game @kind constants */
import { ITEM } from '../../item-ids';
import { allOf, anyOf, hasKeys, placedAt, placedIn } from '../combinators';
import { BIG_DOORS_WAIT, MAY_STAY_SHUT } from './key-order-flags.constants';
import { RANDOMIZER_ROOM_CHESTS } from '../tables/dungeon-final-tower/final-tower-chests.constants';
import type { RuleEntry } from '../rule-entry.type';

const OWN_DOOR_RULES: readonly RuleEntry[] = [
  {
    kind: 'exit', target: 'Tower of Hera Small Key Door', mode: 'add',
    rule: anyOf(MAY_STAY_SHUT, hasKeys(ITEM.smallKeyTowerOfHera, 1)),
  },
  {
    kind: 'exit', target: 'Palace of Darkness Big Key Chest Staircase', mode: 'add',
    rule: anyOf(MAY_STAY_SHUT, hasKeys(ITEM.smallKeyPalaceOfDarkness, 6)),
  },
  {
    kind: 'exit', target: 'Palace of Darkness Spike Statue Room Door', mode: 'add',
    rule: anyOf(MAY_STAY_SHUT, hasKeys(ITEM.smallKeyPalaceOfDarkness, 6)),
  },
  { kind: 'location', target: 'check-178', mode: 'add', rule: anyOf(MAY_STAY_SHUT, hasKeys(ITEM.smallKeyThievesTown, 3)) },
  {
    kind: 'location', target: 'check-224', mode: 'add',
    rule: anyOf(
      hasKeys(ITEM.smallKeyTurtleRock, 6),
      allOf(MAY_STAY_SHUT, placedAt('check-224', ITEM.smallKeyTurtleRock)),
      allOf(BIG_DOORS_WAIT, placedAt('check-224', ITEM.bigKeyTurtleRock)),
    ),
  },
  {
    kind: 'location', target: 'check-248', mode: 'add',
    rule: anyOf(
      hasKeys(ITEM.smallKeyGanonsTower, 7),
      allOf(MAY_STAY_SHUT, placedAt('check-248', ITEM.smallKeyGanonsTower)),
      allOf(BIG_DOORS_WAIT, placedIn(ITEM.bigKeyGanonsTower, RANDOMIZER_ROOM_CHESTS)),
    ),
  },
];

export { OWN_DOOR_RULES };
