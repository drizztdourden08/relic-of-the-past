/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT, useText } from '@drizztdourden08/brock-react';
import { MENU_FORM, nameCatalog } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { formLabelOf } from '@app/language-editor/behavior/names';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { CellPlace } from '../pack-cells.type';

const useCellName = ({ declares, languages }: NamePack) => {
  const t = useT();
  const wordOf = useText();
  return useCallback(({ key, language, form }: CellPlace): string => {
    const name = (nameCatalog.find(key) ?? declares.find((one) => one.key === key))?.label ?? key;
    if (language === LABEL_CELL) return name;
    const place = { name, language: languages.find((one) => one.key === language)?.label ?? language };
    if (form === undefined) return t('language-names:page.cell', place);
    if (form === MENU_FORM) return t('language-names:page.cell-menu', place);
    return t('language-names:page.cell-form', { ...place, form: wordOf(formLabelOf({ id: form, label: form, derived: false })) });
  }, [t, wordOf, declares, languages]);
};

export { useCellName };
