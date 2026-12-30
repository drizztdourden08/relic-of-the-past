/* @layer shared-game @kind constants */
import { BOTTLE_ITEMS } from '../../../item-groups';
import { ITEM } from '../../../item-ids';
import { allOf, hasItem } from '../../combinators';
import { bombs } from '../../helper-rules';
import { compileRule } from '../../rule-eval';
import { countGroup } from '../../rule-node-build';
import type { TrickWay } from './trick-way.type';

const FAIRY_IN_A_BOTTLE = allOf(compileRule(countGroup(BOTTLE_ITEMS, 1)), hasItem(ITEM.bugCatchingNet), bombs());

const WATER_EXITS: readonly string[] = [
  'Lake Hylia Central Island Pier', 'Hobo Bridge', 'Waterfall of Wishing', 'Zoras River',
];

const FAIRY_WAYS: readonly TrickWay[] = WATER_EXITS.map((target) => (
  { trick: 'fairy-water', kind: 'exit', target, needs: FAIRY_IN_A_BOTTLE }));

export { FAIRY_WAYS };
