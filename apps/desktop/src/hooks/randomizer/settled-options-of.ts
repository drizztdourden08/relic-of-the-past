/* @layer renderer-lib @kind logic */
import { buildOptionsSnapshot } from '@rotp/randomizer';
import type { OptionValue, RandomizerOptionsSnapshot } from '@rotp/randomizer';
import { choicesOfSnapshot } from './choices-of-snapshot';
import { snapshotOfChoices } from './randomizer-choices';

const settledOptionsOf = (picked: Readonly<Record<string, OptionValue>>): RandomizerOptionsSnapshot => {
  const stored = buildOptionsSnapshot(picked);
  const settled = snapshotOfChoices(choicesOfSnapshot(stored, ''));
  return { ...stored, values: { ...stored.values, ...settled.values } };
};

export { settledOptionsOf };
