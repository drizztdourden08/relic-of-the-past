/* @layer shared-game @kind logic */
import { LOCKED_ONLINE_OPTION_KEYS } from '../../world/options/locked-online-option-keys.constants';
import type { OptionDef } from '../../world/options.type';

const onlineOptionOf = (option: OptionDef): OptionDef =>
  (LOCKED_ONLINE_OPTION_KEYS.has(option.key) ? { ...option, implementation: 'not-implemented', locked: true } : option);

export { onlineOptionOf };
