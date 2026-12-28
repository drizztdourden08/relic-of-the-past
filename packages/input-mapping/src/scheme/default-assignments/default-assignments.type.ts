/* @layer shared-input @kind types */
import type { ButtonMapping, ModernBindings, SlotAssignment, SnesButton } from '@rotp/game-data';

interface DefaultSource {
  bindings: ModernBindings;
  mappings: readonly ButtonMapping[];
  item: number;
}

interface DefaultRole {
  button: SnesButton;
  assignment: SlotAssignment;
}

export type { DefaultRole, DefaultSource };
