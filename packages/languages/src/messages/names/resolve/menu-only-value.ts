/* @layer shared-game @kind logic */
import type { MenuOnlyValue } from '../../variables/types';
import { MENU_FORM } from '../grammar/grammar.constants';

const menuOnlyValue = (menu: string): MenuOnlyValue => ({ forms: { [MENU_FORM]: menu } });

export { menuOnlyValue };
