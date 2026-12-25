/* @layer shared-game @kind logic */
import { optionByKey } from '../../world/options';
import { LOCAL_ONLY_OPTION_KEYS } from '../../world/options/local-only-option-keys.constants';
import { LOCKED_ONLINE_OPTION_KEYS } from '../../world/options/locked-online-option-keys.constants';
import type { OptionValue, RandomizerOptionsSnapshot } from '../../world/options.type';

const onlineValueOf = (key: string, value: OptionValue): OptionValue =>
  (LOCKED_ONLINE_OPTION_KEYS.has(key) ? optionByKey.get(key)?.baseline ?? value : value);

const onlineValuesOf = (values: RandomizerOptionsSnapshot['values']): RandomizerOptionsSnapshot['values'] =>
  Object.fromEntries(Object.entries(values)
    .filter(([key]) => !LOCAL_ONLY_OPTION_KEYS.has(key))
    .map(([key, value]) => [key, onlineValueOf(key, value)]));

export { onlineValuesOf };
