/* @layer shared-game @kind logic */
import type { NameValue, PackNameValue } from '../../variables/types';
import { MENU_FORM } from '../grammar/grammar.constants';
import { isMenuOnly } from './is-menu-only';

const packValueOver = (value: PackNameValue, below: NameValue | undefined): NameValue | null => {
  if (!isMenuOnly(value)) return value;
  return below ? { ...below, forms: { ...below.forms, [MENU_FORM]: value.forms.menu } } : null;
};

export { packValueOver };
