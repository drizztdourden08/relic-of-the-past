/* @layer shared-game @kind logic */
import { itemNameText } from '../../display-names/item-name-text';
import type { ProgressiveFamilyDef } from '../progressive.type';

const progressiveTierName = (family: ProgressiveFamilyDef, index: number): string => {
  const tier = family.tiers[index];
  return tier === undefined ? (family.tierLabels[index] ?? String(index + 1)) : itemNameText(tier);
};

export { progressiveTierName };
