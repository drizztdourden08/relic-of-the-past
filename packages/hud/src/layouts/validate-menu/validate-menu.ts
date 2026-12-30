/* @layer shared-hud @kind logic */
import { menuAt } from './menu-at';
import { MENU_PATH } from './validate-menu.constants';

const validateMenu = menuAt(MENU_PATH);

export { validateMenu };
