/* @layer shared-hud @kind types */
import type { HudElementSpec } from '../../types/hud-node';

type GlyphSpec = Extract<HudElementSpec, { type: 'glyph' }>;

type GlyphSource = Pick<GlyphSpec, 'position' | 'slot' | 'press'>;

export type { GlyphSource, GlyphSpec };
