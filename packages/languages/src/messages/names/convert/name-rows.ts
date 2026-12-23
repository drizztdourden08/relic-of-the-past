/* @layer shared-game @kind logic */
import type { LanguageSet } from '../../types';
import type { NameDeclaration, NameValue, SetNameVariable } from '../../variables/types';
import { originalValue } from '../catalog/original-value';
import { languageFamily } from '../grammar/language-family';

type NameRows = Map<string, SetNameVariable>;

const cloneValue = (value: NameValue): NameValue => ({
  base: value.base,
  ...(value.grammar ? { grammar: { ...value.grammar } } : {}),
  ...(value.forms ? { forms: { ...value.forms } } : {}),
});

const rowsOf = (set: LanguageSet): NameRows => new Map(
  (set.nameVariables ?? []).map((row) => [row.key, {
    ...row, value: cloneValue(row.value), ...(row.authored ? { authored: cloneValue(row.authored) } : {}),
  }]),
);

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

const setForm = (row: SetNameVariable, form: string, text: string): void => {
  row.value.forms = { ...row.value.forms, [form]: text };
  const authored = row.authored ?? cloneValue(row.value);
  authored.forms = { ...authored.forms, [form]: text };
  row.authored = authored;
};

export { cloneValue, ensureRow, rowsOf, setForm };
export type { NameRows };
