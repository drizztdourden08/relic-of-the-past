/* @layer renderer-widgets @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { useCallback, useContext, useMemo, useState } from 'react';
import { getSpritesBase } from '@rotp/game-data';
import { InventoryEditor, slotValueOf, specBySlot } from '@app/compounds/InventoryEditor';
import type { OpenSlot, SlotHint } from '@app/compounds/InventoryEditor';
import { PointerHintContext } from '../../../behavior/pointer-hint-context';
import { buildSlotSpecs } from '../behavior/build-slot-specs';
import { useLiveInventory } from '../behavior/useLiveInventory';
import { useSlotName } from '../behavior/useSlotName';
import { useSlotWrite } from '../behavior/useSlotWrite';
import { SLOT_HINTS } from '../ItemsTab.constants';
import type { LiveInventoryProps } from '../ItemsTab.type';
import { TierList } from './TierList';

/** The inventory editor fed by the running game: cells give items and write slots through the cheat calls. */
const LiveInventory = ({ scale }: LiveInventoryProps) => {
  const text = useText();
  const spritesBase = getSpritesBase();
  const specs = useMemo(() => specBySlot(buildSlotSpecs(text)), [text]);
  const view = useLiveInventory();
  const pointer = useContext(PointerHintContext);
  const [hovered, setHovered] = useState<number | null>(null);
  const [open, setOpen] = useState<OpenSlot | null>(null);
  const write = useSlotWrite();
  const nameOf = useSlotName(specs, view);
  const close = useCallback(() => setOpen(null), []);

  const hint = useMemo<SlotHint>(() => ({
    show: (title, kind, e) => pointer.show(title, SLOT_HINTS[kind], e),
    move: pointer.move,
    hide: pointer.hide,
  }), [pointer]);

  return (
    <>
      <InventoryEditor
        view={view}
        specs={specs}
        name={nameOf(hovered)}
        hovered={hovered}
        scale={scale}
        spritesBase={spritesBase}
        hint={hint}
        onHover={setHovered}
        onOpen={setOpen}
        write={write}
      />
      {open && (
        <TierList open={open} current={slotValueOf(open.spec, view)} spritesBase={spritesBase} write={write} onClose={close} />
      )}
    </>
  );
};

export { LiveInventory };
