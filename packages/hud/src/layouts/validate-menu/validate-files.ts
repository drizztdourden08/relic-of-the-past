/* @layer shared-hud @kind logic */
import { menuAt } from './menu-at';
import { FILES_PATH } from './validate-menu.constants';

const validateFiles = menuAt(FILES_PATH);

export { validateFiles };
