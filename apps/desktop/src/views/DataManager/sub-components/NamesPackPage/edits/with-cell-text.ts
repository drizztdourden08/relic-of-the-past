/* @layer renderer-components @kind logic */
import { MENU_FORM } from '@rotp/languages';
import type { NamePack, PackLanguage } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { PackCell } from '../pack-cells.type';
import { withMenuWord } from './with-menu-word';
import { withNameValue } from './with-name-value';
import { withVariableLabel } from './with-variable-label';

const withLabelText = (pack: NamePack, { key, text }: PackCell): NamePack => (
  pack.declares.some((one) => one.key === key && one.label !== text) ? withVariableLabel(pack, key, text) : pack
);

const withMenuText = (pack: NamePack, { key, language, text }: PackCell): NamePack => {
  const menu = pack.values[language]?.[key]?.forms?.[MENU_FORM] ?? '';
  return menu === text ? pack : withMenuWord(pack, language, key, text);
};

const withBaseText = (pack: NamePack, language: PackLanguage, { key, text }: PackCell): NamePack => {
  const base = pack.values[language.key]?.[key]?.base ?? '';
  return base === text ? pack : withNameValue(pack, language, key, text);
};

const withCellText = (pack: NamePack, cell: PackCell): NamePack => {
  const { language, form } = cell;
  if (language === LABEL_CELL) return withLabelText(pack, cell);
  const found = pack.languages.find((one) => one.key === language);
  if (!found) return pack;
  if (form === undefined) return withBaseText(pack, found, cell);
  return form === MENU_FORM ? withMenuText(pack, cell) : pack;
};

export { withCellText };
