/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';

const withNewName = (set: LanguageSet, key: string, text: string): LanguageSet => {
  const rows = set.nameVariables ?? [];
  if (rows.some((row) => row.key === key)) return set;
  return {
    ...set,
    nameVariables: [...rows, {
      key,
      category: 'custom',
      label: text,
      origin: 'user',
      menuSlots: [],
      records: [],
      kind: 'name',
      value: { base: text },
    }],
  };
};

export { withNewName };
