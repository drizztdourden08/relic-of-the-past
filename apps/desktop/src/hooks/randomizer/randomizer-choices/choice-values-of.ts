/* @layer renderer-lib @kind logic */
import { CAPACITY_ENABLED_KEY, CAPACITY_PROGRESSIVE_KEY, capacityBonusValuesOf, capacityValuesOf, difficultyValuesOf, itemPowerValuesOf, storyGateValuesOf, progressiveValuesOf, progressiveModeValuesOf, retroBowValuesOf, pondProfileValuesOf, shopScopeValues } from '@rotp/randomizer';
import type { OptionValue } from '@rotp/randomizer';
import type { RandomizerOptionChoices } from './randomizer-choices.type';
import { PLAIN_FIELD_BY_KEY } from './randomizer-choices.constants';

const plainValuesOf = (choices: RandomizerOptionChoices): Record<string, OptionValue> =>
  Object.fromEntries(Object.entries(PLAIN_FIELD_BY_KEY).map(([key, field]) => [key, choices[field]]));

const choiceValuesOf = (choices: RandomizerOptionChoices): Readonly<Record<string, OptionValue>> => ({
  ...plainValuesOf(choices),
  ...shopScopeValues(choices.shops),
  ...choices.shopPrices,
  [CAPACITY_ENABLED_KEY]: choices.capacityEnabled,
  ...capacityValuesOf(choices.capacity),
  [CAPACITY_PROGRESSIVE_KEY]: choices.capacityProgressive,
  ...capacityBonusValuesOf(choices.capacityBonus),
  ...pondProfileValuesOf(choices.ponds, choices.pondShare === true),
  ...progressiveValuesOf(choices.progressiveTiers),
  ...progressiveModeValuesOf(choices.progressiveModes),
  ...retroBowValuesOf(choices.retroBow),
  ...itemPowerValuesOf(choices.itemPower),
  ...difficultyValuesOf(choices.difficulty),
  ...storyGateValuesOf(choices.storyGates),
  ...choices.settingBlocks,
});

export { choiceValuesOf };
