/* @layer renderer-components @kind logic */
import type { LanguageSet, NameValue } from '@rotp/languages';

const copyOf = (value: NameValue): NameValue => ({
  ...value,
  ...(value.grammar ? { grammar: { ...value.grammar } } : {}),
  ...(value.forms ? { forms: { ...value.forms } } : {}),
});

/* Puts a name back to what the set started with. A row with nothing behind it goes away. */
const withNameReset = (set: LanguageSet, key: string): LanguageSet => {
  const rows = set.nameVariables ?? [];
  const row = rows.find((candidate) => candidate.key === key);
  if (!row) return set;
  if (!row.authored) return { ...set, nameVariables: rows.filter((candidate) => candidate.key !== key) };
  const value = copyOf(row.authored);
  return { ...set, nameVariables: rows.map((candidate) => (candidate.key === key ? { ...candidate, value } : candidate)) };
};

export { withNameReset };
