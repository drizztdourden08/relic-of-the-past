/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { ContextMenu } from '@drizztdourden08/tessera/composites';
import type { MenuGroup } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { slotValueOf } from '@app/compounds/InventoryEditor';
import { menuTiers } from '../behavior/menu-tiers';
import type { TierMenuProps } from '../ItemsTab.type';

/** The list a right click opens on a cell: every tier of the slot, the held one checked. */
const TierMenu = ({ menu, view, onPick, onClose }: TierMenuProps) => {
  const t = useT();
  const { spec, point } = menu;
  const current = slotValueOf(spec, view);

  const groups = useMemo<MenuGroup[]>(() => [{
    id: 'tiers',
    items: menuTiers(spec, current, view.bottles).map(({ value, label, held, disabled }, index) => ({
      id: `${index}:${value}`, label, kind: 'radio' as const, checked: held, disabled, onSelect: () => onPick(spec, value),
    })),
  }], [spec, current, view.bottles, onPick]);

  return <ContextMenu open point={point} groups={groups} label={t('save-studio-items:menu.label')} onClose={onClose} />;
};

export { TierMenu };
