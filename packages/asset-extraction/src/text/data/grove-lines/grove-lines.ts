/* @layer shared-asset-extraction @kind logic */
import { GROVE_LINES } from './grove-lines.constants';
import type { GroveLanguage } from './grove-lines.type';

const groveLines = (language: GroveLanguage): readonly string[] => GROVE_LINES[language];

export { groveLines };
