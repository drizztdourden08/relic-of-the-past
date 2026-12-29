/* @layer shared-hud @kind types */
import type { HudElementSpec } from '../../types/hud-node';

type GlyphSpec = Extract<HudElementSpec, { type: 'glyph' }>;

type GlyphSource = Pick<GlyphSpec, 'position' | 'slot' | 'press' | 'tap'>;

export type { GlyphSource, GlyphSpec };
