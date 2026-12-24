/* @layer renderer-components @kind logic */
import { MENU_FORM, nameCatalog } from '@rotp/languages';
import type { PackNameValue } from '@rotp/languages';
import type { PackCell } from '../pack-cells.type';
import { isBlankText } from './is-blank-text';

const valueCellsOf = (language: string, key: string, { base, forms }: PackNameValue): PackCell[] => {
  const hasMenuCell = Boolean(nameCatalog.find(key)?.menuSlots.length);
  const shown = Object.entries(forms ?? {})
    .filter(([form, text]) => isBlankText(text) || (hasMenuCell && form === MENU_FORM));
  return [
    ...(base === undefined ? [] : [{ key, language, text: base }]),
    ...shown.map(([form, text]) => ({ key, language, form, text })),
  ];
};

export { valueCellsOf };
