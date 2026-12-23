/* @layer shared-input @kind logic */
import { DEFAULT_QUICK_MENU, KEYBOARD_QUICK_MENU } from './quick-menu.constants';
import type { CoreBindings, InputBinding } from '@rotp/game-data';

const defaultQuickMenu = ({ confirm }: CoreBindings): InputBinding =>
  (confirm.type === 'keyboard' ? KEYBOARD_QUICK_MENU : DEFAULT_QUICK_MENU);

export { defaultQuickMenu };
