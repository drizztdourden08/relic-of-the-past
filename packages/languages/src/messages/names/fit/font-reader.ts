/* @layer shared-game @kind logic */
import { glyphIndexOf } from '../../layout/glyph-metrics';
import type { GlyphMetrics } from '../../layout/types';
import type { GlyphReader } from './glyph-reader.type';

const fontReader = (metrics: GlyphMetrics): GlyphReader => (text, at) => glyphIndexOf(text, at, metrics)?.length ?? 0;

export { fontReader };
