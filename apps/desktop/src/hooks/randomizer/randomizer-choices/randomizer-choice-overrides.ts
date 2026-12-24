/* @layer renderer-lib @kind logic */
import { reconcileCapacityPond, potionPriceOverrides } from '@rotp/randomizer';
import type { OptionValue } from '@rotp/randomizer';
import type { RandomizerOptionChoices } from './randomizer-choices.type';
import { capacityPondOf } from './capacity-pond-of';
import { choiceValuesOf } from './choice-values-of';

const randomizerChoiceOverrides = (
  choices: RandomizerOptionChoices,
): Readonly<Record<string, OptionValue>> => {
  const { enabled, capacity, pond } = reconcileCapacityPond(capacityPondOf(choices));
  return {
    ...choiceValuesOf({ ...choices, capacityEnabled: enabled, capacity, ponds: { ...choices.ponds, capacity: pond } }),
    ...potionPriceOverrides(choices.shops),
  };
};

export { randomizerChoiceOverrides };
