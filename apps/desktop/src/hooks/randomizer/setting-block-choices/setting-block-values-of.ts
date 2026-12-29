/* @layer renderer-lib @kind logic */
import { SETTING_BLOCK_KEYS, baselineValues } from '@rotp/randomizer';
import type { OptionValue, RandomizerOptionsSnapshot } from '@rotp/randomizer';

const settingBlockValuesOf = (values: RandomizerOptionsSnapshot['values']): Readonly<Record<string, OptionValue>> =>
  Object.fromEntries([...SETTING_BLOCK_KEYS].flatMap((key) => {
    const value = values[key] ?? baselineValues[key];
    return value === undefined ? [] : [[key, value] as const];
  }));

export { settingBlockValuesOf };
