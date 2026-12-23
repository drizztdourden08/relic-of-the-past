/* @layer shared-game @kind logic */
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM } from './grammar.constants';

const deriveDefault = (value: NameValue, form: FormId): string | null => {
  if (form === BASE_FORM) return value.base;
  return form === MENU_FORM ? value.base.toUpperCase() : null;
};

export { deriveDefault };
