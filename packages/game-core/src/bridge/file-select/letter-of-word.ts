/* @layer bridge-wasm @kind logic */
import { kLanguages } from '@rotp/asset-extraction';
import { DIGIT_TILE_SHIFT, FIRST_DIGIT_TILE, KANA_NAME_BIT, SPECIAL_TILE_CODES } from '../../save-file/offline-player-name.constants';
import { kanaText } from '../../save-file/kana-text';
import { codeOfWord } from './code-of-word';

const glyphOf = (code: number): string => {
  const glyph = kLanguages.us?.alphabet[code] ?? ' ';
  return glyph.startsWith('[') ? '?' : glyph;
};

const european = (code: number, language: string): string => {
  const glyph = kLanguages[language]?.alphabet[code] ?? ' ';
  return glyph.startsWith('[') ? '?' : glyph;
};

const letterOfWord = (word: number, tileLanguage: string | null): string => {
  if ((word & KANA_NAME_BIT) !== 0) return kanaText(word);
  const code = codeOfWord(word);
  if (code >= FIRST_DIGIT_TILE) return glyphOf(code - DIGIT_TILE_SHIFT);
  return tileLanguage === null ? glyphOf(SPECIAL_TILE_CODES.get(code) ?? code) : european(code, tileLanguage);
};

export { letterOfWord };
