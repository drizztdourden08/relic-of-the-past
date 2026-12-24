/* @layer renderer-components @kind logic */
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import { newPartUse, partNamesOf, wouldLoop } from '../part-edits';
import { menuIcon } from './menu-icon';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { MenuDeps } from './toolbar-menus.type';

const partItems = ({ insert, parts, openPart }: MenuDeps): MenuNode[] => partNamesOf(parts)
  .filter((name) => !wouldLoop(parts, openPart, name))
  .map((name) => ({
    id: `part-${name}`,
    icon: menuIcon(puzzleIcon),
    label: name,
    onSelect: () => insert(newPartUse(parts, name)),
  }));

export { partItems };
