/* @layer renderer-components @kind logic */
import { MENU_FORM } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { PackCell } from '../pack-cells.type';
import { withMenuWord } from './with-menu-word';
import { withNameValue } from './with-name-value';
import { withVariableLabel } from './with-variable-label';

const withCellText = (pack: NamePack, { key, language, form, text }: PackCell): NamePack => {
  if (language === LABEL_CELL) {
    return pack.declares.some((one) => one.key === key && one.label !== text) ? withVariableLabel(pack, key, text) : pack;
  }
  const found = pack.languages.find((one) => one.key === language);
  if (!found) return pack;
  const value = pack.values[language]?.[key];
  if (form !== undefined && form !== MENU_FORM) return pack;
  if (form === MENU_FORM) return (value?.forms?.[form] ?? '') === text ? pack : withMenuWord(pack, language, key, text);
  return (value?.base ?? '') === text ? pack : withNameValue(pack, found, key, text);
};

export { withCellText };
