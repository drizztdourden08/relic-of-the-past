/* @layer renderer-stores @kind types */
import type { GameSettings, ControlSchemeId } from '@rotp/features';
import type { ModernBindings, SlotAssignment, SlotIndex } from '@rotp/game-data';

type Assignments = Record<SlotIndex, SlotAssignment>;

interface ControlSchemeStore {
  scheme: ControlSchemeId;
  bindings: ModernBindings | null;
  assignments: Assignments;
  setAssignment: (slot: SlotIndex, assignment: SlotAssignment) => void;
  clearAssignment: (slot: SlotIndex) => void;
  setAssignments: (assignments: Assignments) => void;
  _sync: (next: Partial<ControlSchemeStore>) => void;
}

interface ControlSettingsMemo {
  lastApplied: GameSettings | null;
  item: number;
}

export type { Assignments, ControlSchemeStore, ControlSettingsMemo };
