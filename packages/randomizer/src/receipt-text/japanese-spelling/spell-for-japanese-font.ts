/* @layer shared-game @kind logic */
import { JAPANESE_READINGS } from './japanese-readings.constants';
import {
  CLOSING_BRACKET, DROPPED, OPENING_BRACKET, READING_PATTERN, ROW_GLYPHS, RUN_BREAK, SEPARATOR,
} from './spell-for-japanese-font.constants';

const breakableRun = (run: string): string =>
  (run.length > ROW_GLYPHS ? run.replace(RUN_BREAK, 'の ') : run);

const spellForJapaneseFont = (text: string): string => text
  .replace(OPENING_BRACKET, '『')
  .replace(CLOSING_BRACKET, '』')
  .replace(SEPARATOR, ' ')
  .replace(DROPPED, '')
  .replace(READING_PATTERN, (word) => JAPANESE_READINGS[word] ?? word)
  .toUpperCase()
  .split(' ')
  .filter((run) => run !== '')
  .map(breakableRun)
  .join(' ');

export { spellForJapaneseFont };
