/* @layer renderer-lib @kind types */
import type { DeviceFamily, ModernSlot } from '@rotp/game-data';
import type { GlyphSource } from '@rotp/input-mapping';
import type { HudGlyphSpec } from '@app/compounds/HudNodeRenderer';

interface ControllerContentArgs {
  slots: readonly ModernSlot[];
  family: DeviceFamily;
  packId: string;
  glyph: (spec: HudGlyphSpec) => GlyphSource | null;
}

export type { ControllerContentArgs };
