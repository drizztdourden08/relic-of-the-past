/* @layer shared-asset-extraction @kind logic */
import { QUARTER_MAGIC_LINES } from './quarter-magic-lines.constants';
import type { QuarterMagicLanguage, QuarterMagicText } from './quarter-magic-lines.type';
import { QUARTER_MAGIC_NAMES } from './quarter-magic-names.constants';

const quarterMagicText = (language: QuarterMagicLanguage): QuarterMagicText => ({
  lines: QUARTER_MAGIC_LINES[language],
  names: QUARTER_MAGIC_NAMES[language],
});

export { quarterMagicText };
