/* @layer renderer-components @kind logic */
import type { NamePack } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { PackCell } from '../pack-cells.type';
import { withNameValue } from './with-name-value';
import { withVariableLabel } from './with-variable-label';

const withCellText = (pack: NamePack, { key, language, text }: PackCell): NamePack => {
  if (language === LABEL_CELL) {
    return pack.declares.some((one) => one.key === key && one.label !== text) ? withVariableLabel(pack, key, text) : pack;
  }
  const found = pack.languages.find((one) => one.key === language);
  const before = pack.values[language]?.[key]?.base ?? '';
  return found && before !== text ? withNameValue(pack, found, key, text) : pack;
};

export { withCellText };
