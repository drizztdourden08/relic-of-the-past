/* @layer renderer-components @kind logic */
import copyIcon from '@iconify-icons/lucide/copy';
import pencilIcon from '@iconify-icons/lucide/pencil';
import textCursorIcon from '@iconify-icons/lucide/text-cursor-input';
import { menuIcon } from '../toolbar-menus/menu-icon';
import type { MenuGroup, MenuNode } from '@drizztdourden08/tessera/composites';
import type { Translate } from '../translate.type';
import type { PartRow, PartRowActions } from './part-tools.type';

const removalOf = ({ name, uses }: PartRow, remove: () => void, t: Translate): MenuNode => {
  const label = t('hud-editor:parts.remove', { name });
  if (uses > 0) {
    return {
      id: 'remove', icon: 'trash-2', label, disabled: true,
      description: t('hud-editor:parts.remove-used', { count: uses }), onSelect: remove,
    };
  }
  return {
    id: 'remove', kind: 'confirm', tone: 'danger', icon: 'trash-2', label,
    confirm: t('hud-editor:screens.remove-confirm'), onSelect: remove,
  };
};

const partRowGroups = (row: PartRow, actions: PartRowActions, t: Translate): readonly MenuGroup[] => {
  const { name, loops } = row;
  return [
    {
      id: 'use',
      items: [
        {
          id: 'edit', icon: menuIcon(pencilIcon), label: t('hud-editor:parts.edit'),
          onSelect: () => actions.open(name),
        },
        {
          id: 'place', icon: 'plus', label: t('hud-editor:parts.place'), disabled: loops,
          description: loops ? t('hud-editor:parts.place-loop') : undefined, onSelect: () => actions.place(name),
        },
      ],
    },
    {
      id: 'change',
      items: [
        {
          id: 'rename', icon: menuIcon(textCursorIcon), label: t('hud-editor:parts.rename'),
          onSelect: () => actions.askRename(name),
        },
        {
          id: 'duplicate', icon: menuIcon(copyIcon), label: t('hud-editor:parts.duplicate'),
          onSelect: () => actions.duplicate(name),
        },
      ],
    },
    { id: 'remove', items: [removalOf(row, () => actions.remove(name), t)] },
  ];
};

export { partRowGroups };
