/* @layer shared-game @kind constants */
import { JAPANESE_READINGS } from './japanese-readings.constants';

const LONGEST_FIRST = Object.keys(JAPANESE_READINGS).sort((a, b) => b.length - a.length);

const READING_PATTERN = new RegExp(LONGEST_FIRST.join('|'), 'g');

const OPENING_BRACKET = /\s*[（(「]/g;

const CLOSING_BRACKET = /[）)」]/g;

const SEPARATOR = /[：:・_/-]/g;

const DROPPED = /\+/g;

const ROW_GLYPHS = 14;

const RUN_BREAK = /の(?=.)/g;

export {
  CLOSING_BRACKET, DROPPED, OPENING_BRACKET, READING_PATTERN, ROW_GLYPHS, RUN_BREAK, SEPARATOR,
};
