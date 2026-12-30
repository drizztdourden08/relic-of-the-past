/* @layer shared-input @kind types */
import type { ButtonMapping, ModernBindings, SlotAssignment, SlotIndex, SnesButton } from '@rotp/game-data';

interface DefaultSource {
  bindings: ModernBindings;
  mappings: readonly ButtonMapping[];
  item: number;
}

interface DefaultRole {
  button: SnesButton;
  assignment: SlotAssignment;
}

type HeldAssignments = Readonly<Record<SlotIndex, SlotAssignment>>;

export type { DefaultRole, DefaultSource, HeldAssignments };
