/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import type { NameValue } from '../../variables/types';

const sameValue = (a: NameValue, b: NameValue): boolean => JSON.stringify(a) === JSON.stringify(b);

const setHasChangedName = (set: Pick<LanguageSet, 'nameVariables'>): boolean =>
  (set.nameVariables ?? []).some((row) => row.authored !== undefined && !sameValue(row.value, row.authored));

export { setHasChangedName };
