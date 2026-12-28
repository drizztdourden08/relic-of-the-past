/* @layer shared-game @kind types */
import type { SlotAssignment, SlotIndex } from '../../controls/scheme';

type PauseScreen = 'items' | 'gear' | 'status';
type PauseSection =
  | 'items' | 'bottles' | 'sword' | 'shield' | 'mail' | 'bow' | 'passive' | 'actions';

type PauseState =
  | { phase: 'closed' }
  | { phase: 'browsing'; screen: PauseScreen; section: PauseSection; cursor: number }
  | { phase: 'assigning'; screen: PauseScreen; section: PauseSection; cursor: number; target: AssignTarget }
  | { phase: 'closing'; via: 'continue' | 'save-quit' };

type BrowsingState = Extract<PauseState, { phase: 'browsing' }>;
type AssigningState = Extract<PauseState, { phase: 'assigning' }>;

type PauseEvent =
  | { type: 'opened' } | { type: 'closed' } | { type: 'pause' }
  | { type: 'move'; dir: 'up' | 'down' | 'left' | 'right' }
  | { type: 'confirm' } | { type: 'cancel' }
  | { type: 'prevScreen' } | { type: 'nextScreen' }
  | { type: 'slot'; slot: SlotIndex }
  | { type: 'focus'; screen: PauseScreen; section: PauseSection; cursor: number }
  | { type: 'screen'; screen: PauseScreen };

type NavigationEvent = Extract<PauseEvent, { type: 'move' | 'prevScreen' | 'nextScreen' | 'screen' | 'focus' }>;

interface PauseContext {
  owned: readonly boolean[];
  bottles: readonly number[];
  gear: { sword: number; shield: number; mail: number; bow?: number };
  ownedMax: { sword: number; shield: number; mail: number; bow?: number };
  activeItem?: number;
  slotCount?: number;
}

type AssignTarget =
  | { kind: 'item'; hudItem: number }
  | { kind: 'sword' }
  | { kind: 'action' };

type AssignPlan =
  | { outcome: 'ignored' }
  | { outcome: 'refused' }
  | { outcome: 'assign'; assignments: SlotAssignments };

type PauseNameKey =
  | { kind: 'item'; recordId: string; tier: number }
  | { kind: 'bottle'; value: number };

interface ItemCell {
  hudItem: number;
  saveIndex: number;
  sprite: string;
  owned: boolean;
  nameKey: PauseNameKey;
}

type GearKind = 'sword' | 'shield' | 'mail';
type GearLadderKind = GearKind | 'bow';
type HeldLadderKind = GearLadderKind | 'gloves' | 'boomerang';

interface GearTierCell {
  kind: HeldLadderKind;
  tier: number;
  sprite: string;
  owned: boolean;
}

interface RowSegment {
  section: PauseSection;
  start: number;
  length: number;
  column: number;
}

interface CursorPos {
  section: PauseSection;
  cursor: number;
}

interface RowCell {
  section: PauseSection;
  cursor: number;
  column: number;
}

interface GridPoint {
  row: number;
  column: number;
}

type ConfirmTarget =
  | { kind: 'equip'; gear: GearLadderKind; tier: number }
  | { kind: 'unequip'; gear: GearKind }
  | { kind: 'exit'; via: 'continue' | 'save-quit' };

type ConfirmVerb = ConfirmTarget['kind'];

type ConfirmPlan =
  | { outcome: 'ignored' }
  | { outcome: 'refused' }
  | { outcome: 'equip'; gear: GearLadderKind; tier: number }
  | { outcome: 'exit'; via: 'continue' | 'save-quit' };

type SlotAssignments = Readonly<Record<SlotIndex, SlotAssignment>>;

interface SlotLayout {
  assignments: SlotAssignments;
  slot: SlotIndex;
  slots: readonly SlotIndex[];
}

interface SlotPlacement extends SlotLayout {
  target: SlotAssignment;
}

export type {
  AssignPlan, AssignTarget, AssigningState, BrowsingState, ConfirmPlan, ConfirmTarget, ConfirmVerb, CursorPos, GearKind,
  GearLadderKind, GearTierCell, GridPoint, HeldLadderKind, ItemCell, NavigationEvent, PauseContext, PauseEvent, PauseNameKey,
  PauseScreen, PauseSection, PauseState, RowCell, RowSegment, SlotAssignments, SlotLayout, SlotPlacement,
};
