/* @layer shared-game @kind logic */
import { LOCAL_ONLY_OPTION_KEYS } from '../../world/options/local-only-option-keys.constants';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';

const onlineValuesOf = (values: RandomizerOptionsSnapshot['values']): RandomizerOptionsSnapshot['values'] =>
  Object.fromEntries(Object.entries(values).filter(([key]) => !LOCAL_ONLY_OPTION_KEYS.has(key)));

export { onlineValuesOf };
