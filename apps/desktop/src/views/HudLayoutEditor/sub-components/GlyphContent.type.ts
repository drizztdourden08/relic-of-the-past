/* @layer renderer-components @kind types */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { HudElementSpec } from '@rotp/hud';
import type { SlotValueFieldProps } from './SlotValueField.type';

type GlyphSpec = Extract<HudElementSpec, { type: 'glyph' }>;

type GlyphMode = 'position' | 'slot' | 'press' | 'entry';

interface GlyphContentProps extends Pick<SlotValueFieldProps, 'glyphPacks' | 'scope' | 'insideRepeat'> {
  spec: GlyphSpec;
  onChange: (patch: Partial<GlyphSpec>) => void;
}

interface GlyphModeEntry { value: GlyphMode; label: Message; start: Partial<GlyphSpec> }

export type { GlyphContentProps, GlyphMode, GlyphModeEntry, GlyphSpec };
