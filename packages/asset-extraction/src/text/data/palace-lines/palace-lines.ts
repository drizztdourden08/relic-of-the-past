/* @layer shared-asset-extraction @kind logic */
import type { GroveLanguage } from '../grove-lines/grove-lines.type';
import { PALACE_LINE_COUNT, PALACE_LINES } from './palace-lines.constants';

const palaceLines = (language: GroveLanguage): readonly string[] =>
  PALACE_LINES[language] ?? Array.from({ length: PALACE_LINE_COUNT }, () => '');

export { palaceLines };
