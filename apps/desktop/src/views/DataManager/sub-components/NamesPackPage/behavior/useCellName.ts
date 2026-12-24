/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { nameCatalog } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { LABEL_CELL } from '../NamesPackPage.constants';
import type { CellPlace } from '../pack-cells.type';

const useCellName = ({ declares, languages }: NamePack) => {
  const t = useT();
  return useCallback(({ key, language }: CellPlace): string => {
    const name = (nameCatalog.find(key) ?? declares.find((one) => one.key === key))?.label ?? key;
    if (language === LABEL_CELL) return name;
    const label = languages.find((one) => one.key === language)?.label ?? language;
    return t('language-names:page.cell', { name, language: label });
  }, [t, declares, languages]);
};

export { useCellName };
