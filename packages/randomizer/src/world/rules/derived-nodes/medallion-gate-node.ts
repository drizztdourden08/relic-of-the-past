/* @layer shared-game @kind logic */
import { all, any, helper, option } from '../rule-node-build';
import type { DerivedHelperName, RuleNode, RuleOptionKey } from '../rule-node.type';

const medallionGateNode = (key: RuleOptionKey, held: DerivedHelperName): RuleNode =>
  any(option(key, 'open'), all(helper('canUseMedallion'), helper(held)));

export { medallionGateNode };
