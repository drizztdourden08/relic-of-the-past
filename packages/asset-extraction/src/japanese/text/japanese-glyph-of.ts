/* @layer shared-asset-extraction @kind logic */
import {
  GLYPH_LIMIT, IDEOGRAPHIC_SPACE, KANA_CHARSET, PRIVATE_USE_BASE, SPACE_CHAR, SPACE_GLYPH,
} from './japanese-charset.constants';
import { KANJI_CHARSET, UNIDENTIFIED_KANJI } from './japanese-kanji.constants';
import { KANJI_BASE } from './japanese-text.constants';

const japaneseGlyphOf = (char: string): number | null => {
  if (char === SPACE_CHAR || char === IDEOGRAPHIC_SPACE) return SPACE_GLYPH;
  const kana = KANA_CHARSET.indexOf(char);
  if (kana >= 0) return kana;
  const kanji = char === UNIDENTIFIED_KANJI ? -1 : KANJI_CHARSET.indexOf(char);
  if (kanji >= 0) return KANJI_BASE + kanji;
  const privateUse = (char.codePointAt(0) ?? 0) - PRIVATE_USE_BASE;
  return privateUse >= 0 && privateUse < GLYPH_LIMIT ? privateUse : null;
};

export { japaneseGlyphOf };
