/* @layer renderer-lib @kind logic */
import { buildOptionsSnapshot } from '@rotp/randomizer';
import type { OptionValue, RandomizerOptionsSnapshot } from '@rotp/randomizer';
import { choicesOfSnapshot } from './choices-of-snapshot';
import { randomizerChoiceOverrides } from './randomizer-choices';

const settledOptionsOf = (picked: Readonly<Record<string, OptionValue>>): RandomizerOptionsSnapshot => {
  const choices = choicesOfSnapshot(buildOptionsSnapshot(picked), '');
  return buildOptionsSnapshot({ ...picked, ...randomizerChoiceOverrides(choices) });
};

export { settledOptionsOf };
