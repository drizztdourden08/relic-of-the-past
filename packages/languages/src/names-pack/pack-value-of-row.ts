/* @layer shared-storage @kind logic */
import type { NameValue, PackNameValue, SetNameVariable } from '../messages';
import { MENU_FORM, menuOnlyValue, withoutTextSpellings } from '../messages/names';

const linesOf = ({ base, grammar, forms = {} }: NameValue): string => JSON.stringify([
  base,
  grammar ?? null,
  Object.entries(forms).filter(([form]) => form !== MENU_FORM).sort(([a], [b]) => a.localeCompare(b)),
]);

const packValueOfRow = (row: SetNameVariable): PackNameValue => {
  const value = withoutTextSpellings(row.value);
  const authored = row.authored ? withoutTextSpellings(row.authored) : null;
  const menu = value.forms?.[MENU_FORM];
  const isMenuAlone = authored !== null && menu !== undefined && menu !== authored.forms?.[MENU_FORM]
    && linesOf(value) === linesOf(authored);
  return isMenuAlone ? menuOnlyValue(menu) : value;
};

export { packValueOfRow };
