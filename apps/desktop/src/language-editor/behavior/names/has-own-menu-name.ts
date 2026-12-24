/* @layer renderer-components @kind logic */
import { MENU_FORM } from '@rotp/languages';
import type { NameEntry } from '@rotp/languages';

const hasOwnMenuName = (entry: NameEntry | null): boolean => {
  if (entry === null || entry.baseline === null || entry.declaration.menuSlots.length === 0) return false;
  const menu = entry.layers[0]?.value.forms?.[MENU_FORM];
  return menu !== undefined && menu !== entry.baseline.forms?.[MENU_FORM];
};

export { hasOwnMenuName };
