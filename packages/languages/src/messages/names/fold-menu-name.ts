/* @layer shared-game @kind logic */
import type { LanguageSet } from '../types';
import type { NameDeclaration, NameValue, SetNameVariable } from '../variables/types';
import { originalValue } from './catalog/original-value';
import { MENU_FORM } from './grammar';
import type { LanguageFamily } from './grammar';
import { readMenuSlot } from './menu/read-menu-slot';
import { rowOf } from './row-of';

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

const foldMenuName = (
  rows: Map<string, SetNameVariable>, set: LanguageSet, declaration: NameDeclaration, family: LanguageFamily | null,
): void => {
  const menu = storedMenuText(set, declaration);
  if (menu === null) return;
  const existing = rows.get(declaration.key);
  if (existing?.value.forms?.[MENU_FORM] !== undefined) return;
  if (existing) {
    const authored = withMenu(existing.authored ?? existing.value, menu);
    rows.set(declaration.key, { ...existing, value: withMenu(existing.value, menu), authored });
    return;
  }
  const value = originalValue(declaration.key, family);
  if (value) rows.set(declaration.key, rowOf(declaration, withMenu(value, menu)));
};

export { foldMenuName };
