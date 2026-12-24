/* @layer renderer-components @kind logic */
import { menuIcon } from './menu-icon';
import { MENU_PIECES } from './menu-items.constants';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { MenuDeps } from './toolbar-menus.type';

const menuItems = ({ insert, t }: MenuDeps): MenuNode[] => MENU_PIECES.map(({ id, icon, label, hint, make }) => ({
  id, icon: menuIcon(icon), label: t(label), description: t(hint), onSelect: () => insert(make()),
}));

export { menuItems };
