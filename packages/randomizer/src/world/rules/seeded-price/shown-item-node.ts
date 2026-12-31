/* @layer shared-game @kind logic */
import { meterConsumingItems } from '../../item-usability';
import { countGroup, seedIs, seedRef, when } from '../rule-node-build';
import { priceField } from './price-field';
import type { RuleNode } from '../rule-node.type';

const shownItemNode = (prefix: string, isHeldEnough: boolean): RuleNode => {
  const item = priceField.item(prefix);
  const usable: RuleNode = { op: 'has', item: seedRef(item) };
  if (!isHeldEnough) return usable;
  return [...meterConsumingItems()].reduceRight<RuleNode>(
    (otherwise, key) => when(seedIs(item, key), countGroup([key], 1), otherwise), usable,
  );
};

export { shownItemNode };
