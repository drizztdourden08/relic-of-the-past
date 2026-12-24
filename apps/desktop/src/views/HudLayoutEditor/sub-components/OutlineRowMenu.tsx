/* @layer renderer-components @kind component */
import copyIcon from '@iconify-icons/lucide/copy';
import eyeIcon from '@iconify-icons/lucide/eye';
import eyeOffIcon from '@iconify-icons/lucide/eye-off';
import lockIcon from '@iconify-icons/lucide/lock';
import lockOpenIcon from '@iconify-icons/lucide/lock-open';
import { DropdownMenu } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { nodeById } from '@app/hud-layout-editing/node-edits';
import { partMenuItems } from '@app/hud-layout-editing/part-tools';
import { STEP_ICON, STEP_KEY, stepOptions } from '@app/hud-layout-editing/step-intent';
import { menuIcon } from '@app/hud-layout-editing/toolbar-menus/menu-icon';
import type { MenuNode } from '@drizztdourden08/tessera/composites';
import type { OutlineRowMenuProps } from './OutlineRowMenu.type';

const OutlineRowMenu = (props: OutlineRowMenuProps) => {
  const t = useT();
  const { doc, id, anchorRef, marks, actions, onClose } = props;
  const { hidden, pinned } = marks;
  const isHidden = hidden.isOn(id);
  const isPinned = pinned.isOn(id);
  const node = nodeById(doc, id);

  const items: MenuNode[] = [
    ...stepOptions(doc, id, t).map((option) => ({
      id: option.direction,
      icon: STEP_ICON[option.direction],
      label: option.label,
      shortcut: `mod+${STEP_KEY[option.direction]}`,
      disabled: isPinned || !option.enabled,
      onSelect: () => actions.onStep(id, option.direction),
    })),
    { separator: true },
    {
      id: 'duplicate',
      icon: menuIcon(copyIcon),
      label: t('hud-editor:outline-row-menu.duplicate'),
      disabled: !actions.onDuplicate,
      onSelect: () => actions.onDuplicate?.(id),
    },
    {
      id: 'hide',
      icon: menuIcon(isHidden ? eyeIcon : eyeOffIcon),
      label: isHidden ? t('hud-editor:outline-row-menu.show') : t('hud-editor:outline-row-menu.hide'),
      disabled: hidden.isInherited(id),
      onSelect: () => hidden.toggle(id),
    },
    {
      id: 'lock',
      icon: menuIcon(isPinned ? lockOpenIcon : lockIcon),
      label: isPinned ? t('hud-editor:outline-row-menu.unlock') : t('hud-editor:outline-row-menu.lock'),
      disabled: pinned.isInherited(id),
      onSelect: () => pinned.toggle(id),
    },
    { separator: true },
    ...(node ? [...partMenuItems(node, actions.parts, t), { separator: true } as const] : []),
    {
      id: 'remove',
      icon: 'x',
      label: t('hud-editor:outline-row-menu.delete'),
      tone: 'danger',
      disabled: isPinned,
      onSelect: () => actions.onRemove(id),
    },
  ];

  return (
    <DropdownMenu
      groups={[{ id: 'outline-row', items }]} label={t('hud-editor:outline-row-menu.label.outline-row')}
      anchorRef={anchorRef} onClose={onClose}
    />
  );
};

export { OutlineRowMenu };
