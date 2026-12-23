/* @layer renderer-hud @kind logic */
import { ASCII_END, MARK_OF_COMBINING, STROKED_LETTERS } from '../PauseText.constants';
import type { PauseGlyph } from '../PauseText.type';
import { columnsOf } from './columns-of';

const plainStem = (char: string): string | null => {
  if (char === '&') return 'font-symbol-ampersand';
  if (/^[A-Z]$/.test(char)) return `font-letter-${char.toLowerCase()}`;
  if (/^[0-9]$/.test(char)) return `font-digit-${char}`;
  return null;
};

const plainGlyph = (char: string): PauseGlyph | null => {
  const stem = plainStem(char);
  const isAscii = (char.codePointAt(0) ?? ASCII_END) < ASCII_END;
  return stem || isAscii ? { stem, columns: columnsOf(char), mark: null } : null;
};

const glyphOf = (char: string): PauseGlyph | null => {
  const [base = '', combining, ...extra] = [...(STROKED_LETTERS[char] ?? char.normalize('NFD'))];
  if (combining === undefined) return plainGlyph(base);
  const mark = MARK_OF_COMBINING[combining];
  if (!mark || extra.length > 0 || !/^[A-Z]$/.test(base)) return null;
  return { stem: `font-letter-${base.toLowerCase()}`, columns: 1, mark };
};

export { glyphOf };
