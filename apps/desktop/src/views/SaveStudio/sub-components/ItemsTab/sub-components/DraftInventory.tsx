/* @layer renderer-components @kind component */
import { useState } from 'react';
import { InventoryEditor } from '@app/compounds/InventoryEditor';
import { useSlotName } from '@app/views/CheatsWidget/sub-components/ItemsTab';
import { slotOfField } from '../behavior/slot-of-field';
import { useDraftInventory } from '../behavior/useDraftInventory';
import { ITEMS_SCALE } from '../ItemsTab.constants';
import type { DraftInventoryProps } from '../ItemsTab.type';
import { TierMenu } from './TierMenu';

/** The inventory editor fed by the draft of a save file: a click steps a cell's tier, a right click lists the tiers. */
const DraftInventory = (props: DraftInventoryProps) => {
  const { spritesBase, focus } = props;
  const { specs, view, marked, menu, write, pick, open, close } = useDraftInventory(props);
  const [hovered, setHovered] = useState<number | null>(null);
  const nameOf = useSlotName(specs, view);
  const shown = hovered ?? slotOfField(specs, focus);

  return (
    <>
      <InventoryEditor
        view={view}
        specs={specs}
        name={nameOf(shown)}
        hovered={shown}
        scale={ITEMS_SCALE}
        spritesBase={spritesBase}
        marked={marked}
        onHover={setHovered}
        onOpen={open}
        write={write}
      />
      {menu !== null && <TierMenu menu={menu} view={view} onPick={pick} onClose={close} />}
    </>
  );
};

export { DraftInventory };
