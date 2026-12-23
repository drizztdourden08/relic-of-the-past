/* @layer renderer-components @kind logic */
import type { LanguageSet, NameDeclaration, NameValue } from '@rotp/languages';

const withNameValue = (set: LanguageSet, declaration: NameDeclaration, value: NameValue): LanguageSet => {
  const rows = set.nameVariables ?? [];
  if (rows.some((row) => row.key === declaration.key)) {
    return { ...set, nameVariables: rows.map((row) => (row.key === declaration.key ? { ...row, value } : row)) };
  }
  return { ...set, nameVariables: [...rows, { ...declaration, kind: 'name', value }] };
};

export { withNameValue };
