/* @layer shared-game @kind logic */
import type { GlossaryTerm, LanguageSet } from '../types';
import type { NameDeclaration, NameValue, SetNameVariable } from '../variables/types';
import { nameCatalog } from './catalog/name-catalog';
import { originalValue } from './catalog/original-value';
import { userDeclaration } from './catalog/user-declaration';
import { languageFamily } from './grammar/language-family';
import { readMenuSlot } from './menu/menu-slot';

const MENU_FORM = 'menu';

const rowOf = (declaration: NameDeclaration, value: NameValue): SetNameVariable => ({
  ...declaration,
  kind: 'name',
  value,
  authored: { ...value, ...(value.forms ? { forms: { ...value.forms } } : {}) },
});

const termRow = (term: GlossaryTerm): SetNameVariable => {
  const declaration = nameCatalog.find(term.key) ?? userDeclaration(term.key, term.value);
  return rowOf(term.note === undefined ? declaration : { ...declaration, note: term.note }, { base: term.value });
};

const storedMenuText = (set: LanguageSet, declaration: NameDeclaration): string | null => {
  for (const slot of declaration.menuSlots) {
    const text = readMenuSlot(set.names, slot);
    if (text !== null && text.length > 0) return text;
  }
  return null;
};

const withMenu = (value: NameValue, menu: string): NameValue => ({
  ...value,
  forms: { ...value.forms, [MENU_FORM]: menu },
});

const foldLegacyVariables = (set: LanguageSet): LanguageSet => {
  const family = languageFamily(set.base);
  const rows = new Map((set.nameVariables ?? []).map((row) => [row.key, row]));
  const glossary: GlossaryTerm[] = [];

  for (const term of set.glossary) {
    if (rows.has(term.key)) glossary.push(term);
    else rows.set(term.key, termRow(term));
  }

  for (const declaration of nameCatalog.all()) {
    const menu = storedMenuText(set, declaration);
    if (menu === null) continue;
    const existing = rows.get(declaration.key);
    if (existing?.value.forms?.[MENU_FORM] !== undefined) continue;
    if (existing) {
      const authored = withMenu(existing.authored ?? existing.value, menu);
      rows.set(declaration.key, { ...existing, value: withMenu(existing.value, menu), authored });
      continue;
    }
    const value = originalValue(declaration.key, family);
    if (value) rows.set(declaration.key, rowOf(declaration, withMenu(value, menu)));
  }

  return { ...set, glossary, nameVariables: [...rows.values()] };
};

export { foldLegacyVariables };
