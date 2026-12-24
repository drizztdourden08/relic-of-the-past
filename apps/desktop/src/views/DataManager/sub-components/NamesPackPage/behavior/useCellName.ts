/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { nameCatalog } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { CellPlace } from '../pack-cells.type';

const useCellName = ({ declares, languages }: NamePack) => {
  const t = useT();
  return useCallback(({ key, language, form }: CellPlace): string => {
    const name = (nameCatalog.find(key) ?? declares.find((one) => one.key === key))?.label ?? key;
    if (language === LABEL_CELL) return name;
    const place = { name, language: languages.find((one) => one.key === language)?.label ?? language };
    return form === undefined ? t('language-names:page.cell', place) : t('language-names:page.cell-menu', place);
  }, [t, declares, languages]);
};

export { useCellName };
