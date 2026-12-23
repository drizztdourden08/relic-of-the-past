/* @layer shared-game @kind logic */
import { matchGlyphs } from '../../layout/glyph-metrics';
import type { GlyphMetrics } from '../../layout/types';

const checkGlyphs = (text: string, metrics: GlyphMetrics): string[] => (
  [...new Set(matchGlyphs(text, metrics).unmatched)]
);

export { checkGlyphs };
