/* @layer renderer-components @kind logic */
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import { newElement } from '../new-node';
import { menuIcon } from './menu-icon';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { MenuDeps } from './toolbar-menus.type';

const partItems = ({ insert, parts }: MenuDeps): MenuNode[] => Object.keys(parts).map((name) => ({
  id: `part-${name}`,
  icon: menuIcon(puzzleIcon),
  label: name,
  onSelect: () => insert(newElement({ type: 'part', name })),
}));

export { partItems };
