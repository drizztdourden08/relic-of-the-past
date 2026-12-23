/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { slotValueOf, specBySlot } from '@app/compounds/InventoryEditor';
import type { OpenSlot, SlotSpec, SlotWrite } from '@app/compounds/InventoryEditor';
import { buildSlotSpecs } from '@app/views/CheatsWidget/sub-components/ItemsTab';
import { BOMBS_SLOT } from '../ItemsTab.constants';
import type { DraftInventoryProps, OpenMenu } from '../ItemsTab.type';
import { draftView } from './draft-view';
import { markedSlots } from './marked-slots';
import { nextTier } from './next-tier';
import { slotWriteToChange } from './slot-write-to-change';

/** The inventory editor's state over a draft: its view, the marked slots, the writes as changes and the tier menu. */
const useDraftInventory = ({ block, readOnly, warnings, change }: DraftInventoryProps) => {
  const text = useText();
  const specs = useMemo(() => specBySlot(buildSlotSpecs(text)), [text]);
  const view = useMemo(() => draftView(block), [block]);
  const marked = useMemo(() => markedSlots(specs, warnings), [specs, warnings]);
  const [menu, setMenu] = useState<OpenMenu | null>(null);

  const write = useCallback((slotWrite: SlotWrite): void => {
    const next = readOnly ? null : slotWriteToChange(slotWrite, block);
    if (next !== null) change(next);
  }, [readOnly, block, change]);

  const pick = useCallback((spec: SlotSpec, value: number): void => {
    write({ op: 'set', slot: spec.slot, value });
  }, [write]);

  const open = useCallback(({ spec, anchor, via }: OpenSlot): void => {
    if (readOnly) return;
    if (via === 'click' && spec.kind !== 'bottle' && spec.slot !== BOMBS_SLOT) {
      pick(spec, nextTier(spec, slotValueOf(spec, view)));
      return;
    }
    const { left, bottom } = anchor.getBoundingClientRect();
    setMenu({ spec, point: { x: left, y: bottom } });
  }, [readOnly, pick, view]);

  const close = useCallback(() => setMenu(null), []);

  return { specs, view, marked, menu, write, pick, open, close };
};

export { useDraftInventory };
