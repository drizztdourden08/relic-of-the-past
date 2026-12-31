/* @layer shared-game @kind logic */
import { plainQuarterMagicLines, quarterMagicText } from '@rotp/asset-extraction';
import type { QuarterMagicTextsParams } from './compile.type';
import { ownLineTexts } from './own-line-texts';

const quarterMagicTexts = ({ language, ...rest }: QuarterMagicTextsParams): string[] =>
  ownLineTexts({ ...rest, text: quarterMagicText(language), plain: plainQuarterMagicLines(language) });

export { quarterMagicTexts };
