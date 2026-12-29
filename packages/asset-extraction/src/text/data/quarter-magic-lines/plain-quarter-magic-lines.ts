/* @layer shared-asset-extraction @kind logic */
import type { QuarterMagicLanguage } from './quarter-magic-lines.type';
import { quarterMagicText } from './quarter-magic-text';

const plainQuarterMagicLines = (language: QuarterMagicLanguage): string[] => {
  const { lines, names } = quarterMagicText(language);
  return lines.map((line) => (
    Object.entries(names).reduce((text, [key, name]) => text.replaceAll(`[@${key}]`, name), line)
  ));
};

export { plainQuarterMagicLines };
