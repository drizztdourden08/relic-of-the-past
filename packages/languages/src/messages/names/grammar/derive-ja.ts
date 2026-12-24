/* @layer shared-game @kind logic */
import type { FormId, NameValue } from '../../variables/types';
import { BASE_FORM, MENU_FORM } from './grammar.constants';

const deriveJa = (value: NameValue, form: FormId): string | null => (
  form === BASE_FORM || form === MENU_FORM ? value.base : null
);

export { deriveJa };
