/* @layer shared-game @kind logic */
import type { NameValue } from '../../variables/types';

const cloneValue = (value: NameValue): NameValue => ({
  base: value.base,
  ...(value.grammar ? { grammar: { ...value.grammar } } : {}),
  ...(value.forms ? { forms: { ...value.forms } } : {}),
});

export { cloneValue };
