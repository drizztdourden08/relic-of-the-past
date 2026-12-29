/* @layer shared-hud @kind types */
import type { HudElementSpec } from '../../types/hud-node';

type GlyphSource = Pick<Extract<HudElementSpec, { type: 'glyph' }>, 'position' | 'slot' | 'press' | 'tap'>;

export type { GlyphSource };
