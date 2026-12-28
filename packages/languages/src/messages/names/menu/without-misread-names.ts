/* @layer shared-game @kind logic */
import type { NameTable } from '../../types';
import { MISREAD_MENU_NAMES } from './misread-menu-names.constants';

const withoutMisreadNames = (names: NameTable): NameTable => ({
  ...names,
  items: Object.fromEntries(Object.entries(names.items).filter(([, text]) => !MISREAD_MENU_NAMES.has(text))),
});

export { withoutMisreadNames };
