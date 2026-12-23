/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import { cloneValue } from './clone-value';
import type { NameRows } from './name-rows.type';

const rowsOf = (set: LanguageSet): NameRows => new Map(
  (set.nameVariables ?? []).map((row) => [row.key, {
    ...row, value: cloneValue(row.value), ...(row.authored ? { authored: cloneValue(row.authored) } : {}),
  }]),
);

export { rowsOf };
