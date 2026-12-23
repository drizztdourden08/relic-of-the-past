/* @layer shared-game @kind logic */
import type { GlossaryTerm, LanguageSet } from '../types';
import type { SetNameVariable } from '../variables/types';
import { nameCatalog } from './catalog/name-catalog';
import { userDeclaration } from './catalog/user-declaration';
import { foldMenuName } from './fold-menu-name';
import { languageFamily } from './grammar';
import { rowOf } from './row-of';

const termRow = (term: GlossaryTerm): SetNameVariable => {
  const declaration = nameCatalog.find(term.key) ?? userDeclaration(term.key, term.value);
  return rowOf(term.note === undefined ? declaration : { ...declaration, note: term.note }, { base: term.value });
};

const foldLegacyVariables = (set: LanguageSet): LanguageSet => {
  const family = languageFamily(set.base);
  const rows = new Map((set.nameVariables ?? []).map((row) => [row.key, row]));
  const glossary: GlossaryTerm[] = [];

  for (const term of set.glossary) {
    if (rows.has(term.key)) glossary.push(term);
    else rows.set(term.key, termRow(term));
  }

  for (const declaration of nameCatalog.all()) foldMenuName(rows, set, declaration, family);

  return { ...set, glossary, nameVariables: [...rows.values()] };
};

export { foldLegacyVariables };
