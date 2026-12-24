/* @layer shared-hud @kind types */
import type { HudElementSpec } from '../../types/hud-node';

type GlyphSpec = Extract<HudElementSpec, { type: 'glyph' }>;

export type { GlyphSpec };
