/* @layer renderer-components @kind types */
import type { ProfileSlots, SlotRef } from '../../SaveStudio.type';

interface SlotListProps {
  groups: readonly ProfileSlots[];
  loading: boolean;
  selected: SlotRef | null;
  onSelect: (target: SlotRef) => void;
  onCreate: (target: SlotRef) => void;
}

export type { SlotListProps };
