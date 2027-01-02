/* @layer shared-asset-extraction @kind logic */
import { plainLines } from '../plain-lines';
import type { QuarterMagicLanguage } from './quarter-magic-lines.type';
import { quarterMagicText } from './quarter-magic-text';

const plainQuarterMagicLines = (language: QuarterMagicLanguage): string[] => plainLines(quarterMagicText(language));

export { plainQuarterMagicLines };
