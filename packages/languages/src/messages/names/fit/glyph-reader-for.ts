/* @layer shared-game @kind logic */
import type { GlyphMetrics } from '../../layout/types';
import { languageFamily } from '../grammar/language-family';
import { fontReader } from './font-reader';
import type { GlyphReader } from './glyph-reader.type';
import { japaneseReader } from './japanese-reader';

const glyphReaderFor = (base: string, metrics: GlyphMetrics | null): GlyphReader | null => {
  if (languageFamily(base) === 'ja') return japaneseReader;
  return metrics === null ? null : fontReader(metrics);
};

export { glyphReaderFor };
