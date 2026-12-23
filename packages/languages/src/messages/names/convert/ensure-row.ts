/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import type { NameDeclaration, SetNameVariable } from '../../variables/types';
import { originalValue } from '../catalog/original-value';
import { languageFamily } from '../grammar/language-family';
import { cloneValue } from './clone-value';
import type { NameRows } from './name-rows.type';

const ensureRow = (rows: NameRows, set: LanguageSet, declaration: NameDeclaration | null): SetNameVariable | null => {
  if (!declaration) return null;
  const existing = rows.get(declaration.key);
  if (existing) {
    existing.authored ??= cloneValue(existing.value);
    return existing;
  }
  const original = originalValue(declaration.key, languageFamily(set.base));
  if (!original) return null;
  const row: SetNameVariable = {
    ...declaration, kind: 'name', value: cloneValue(original), authored: cloneValue(original),
  };
  rows.set(row.key, row);
  return row;
};

export { ensureRow };
