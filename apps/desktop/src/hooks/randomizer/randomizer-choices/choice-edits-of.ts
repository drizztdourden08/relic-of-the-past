/* @layer renderer-lib @kind logic */
import type { OptionValue } from '@rotp/randomizer';
import type { RandomizerOptionChoices } from './randomizer-choices.type';
import { choiceValuesOf } from './choice-values-of';

const choiceEditsOf = (
  shown: RandomizerOptionChoices, next: RandomizerOptionChoices,
): Readonly<Record<string, OptionValue>> => {
  const before = choiceValuesOf(shown);
  return Object.fromEntries(Object.entries(choiceValuesOf(next)).filter(([key, value]) => before[key] !== value));
};

export { choiceEditsOf };
