/* @layer renderer-components @kind logic */
import pencilIcon from '@iconify-icons/lucide/pencil';
import puzzleIcon from '@iconify-icons/lucide/puzzle';
import ungroupIcon from '@iconify-icons/lucide/ungroup';
import { isPartUse } from '../part-edits';
import { menuIcon } from '../toolbar-menus/menu-icon';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { HudNode } from '@rotp/hud';
import type { Translate } from '../translate.type';
import type { PartNodeActions } from './part-tools.type';

const partMenuItems = (node: HudNode, { askMake, edit, unpack }: PartNodeActions, t: Translate): MenuNode[] => {
  const { id } = node;
  if (!isPartUse(node)) {
    return [
      { id: 'make-part', icon: menuIcon(puzzleIcon), label: t('hud-editor:parts.make'), onSelect: () => askMake(id) },
    ];
  }
  return [
    { id: 'edit-part', icon: menuIcon(pencilIcon), label: t('hud-editor:parts.edit'), onSelect: () => edit(id) },
    { id: 'unpack-part', icon: menuIcon(ungroupIcon), label: t('hud-editor:parts.unpack'), onSelect: () => unpack(id) },
  ];
};

export { partMenuItems };
