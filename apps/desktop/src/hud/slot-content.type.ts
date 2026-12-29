/* @layer renderer-lib @kind types */
import type { DeviceFamily, ModernSlot, SlotAssignment, SlotIndex } from '@rotp/game-data';
import type { HudControllerKind, HudControls } from '@rotp/hud';
import type { DpadGlyph, GlyphPack, GlyphSource } from '@rotp/input-mapping';
import type { HudControllerContent, HudGlyphSpec, HudSlotContent } from '@app/compounds/HudNodeRenderer';

interface SlotContentInput {
  slots: readonly ModernSlot[];
  assignments: Readonly<Record<SlotIndex, SlotAssignment>>;
  items: readonly number[];
  bottles: readonly number[];
  shared?: number;
  swordTier: number;
  packId: string;
  packs: readonly GlyphPack[];
  family: DeviceFamily;
  kind: HudControllerKind;
  counts: { arrows: number; bombs: number };
}

type SlotScopeInput = Pick<SlotContentInput, 'slots' | 'assignments' | 'items' | 'bottles' | 'shared' | 'swordTier' | 'counts'>;

interface PackSlotGlyphInput {
  slot: ModernSlot;
  order: number;
  packId: string;
  packs: readonly GlyphPack[];
  family: DeviceFamily;
}

interface SlotContent {
  slots: Record<SlotIndex, HudSlotContent>;
  filledSlots: number[];
  glyph: (spec: HudGlyphSpec) => GlyphSource | null;
  dpad: DpadGlyph | null;
  controller: HudControllerContent;
  controls: HudControls;
  signature: string;
  scope: Record<string, number>;
}

export type { PackSlotGlyphInput, SlotContent, SlotContentInput, SlotScopeInput };
