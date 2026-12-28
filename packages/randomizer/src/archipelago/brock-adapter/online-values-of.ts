/* @layer shared-game @kind logic */
import { optionByKey } from '../../world/options';
import { LOCKED_ONLINE_OPTION_KEYS } from '../../world/options/locked-online-option-keys.constants';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';

const onlineValuesOf = (values: RandomizerOptionsSnapshot['values']): RandomizerOptionsSnapshot['values'] =>
  Object.fromEntries(Object.entries(values)
    .map(([key, value]) => [key, LOCKED_ONLINE_OPTION_KEYS.has(key) ? optionByKey.get(key)?.baseline ?? value : value]));

export { onlineValuesOf };
