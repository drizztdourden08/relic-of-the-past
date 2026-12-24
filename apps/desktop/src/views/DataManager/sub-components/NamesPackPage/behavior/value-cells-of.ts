/* @layer renderer-components @kind logic */
import { MENU_FORM, nameCatalog } from '@rotp/languages';
import type { PackNameValue } from '@rotp/languages';
import type { PackCell } from '../pack-cells.type';

const valueCellsOf = (language: string, key: string, { base, forms }: PackNameValue): PackCell[] => {
  const menu = nameCatalog.find(key)?.menuSlots.length ? forms?.[MENU_FORM] : undefined;
  return [
    ...(base === undefined ? [] : [{ key, language, text: base }]),
    ...(menu === undefined ? [] : [{ key, language, form: MENU_FORM, text: menu } as const]),
  ];
};

export { valueCellsOf };
