/* @layer shared-game @kind logic */
import { isProgressionUnder } from '../pool/progression-class';
import { AUTO_ADVANCEMENT } from './accessibility-check.constants';
import type { AccessibilityInput } from './accessibility.type';
import type { ItemKey } from '../item-ids';
const advancementItemsOf = ({ capacity, enemyNumbers }: AccessibilityInput): ((item: ItemKey) => boolean) => {
  const isProgression = isProgressionUnder(capacity, enemyNumbers);
  return (item: ItemKey): boolean => AUTO_ADVANCEMENT.has(item) || isProgression(item);
};

const accessibilityFailures = (input: AccessibilityInput): string[] => {
  const { mode, uncollected, missedEvents, placedItems } = input;
  if (mode === 'minimal') return [];
  if (mode === 'full') return [...uncollected, ...missedEvents];
  const isAdvancement = advancementItemsOf(input);
  return [
    ...uncollected.filter((key) => {
      const item = placedItems.get(key);
      return item !== undefined && isAdvancement(item);
    }),
    ...missedEvents,
  ];
};

export { accessibilityFailures };
