/* @layer shared-game @kind logic */
import { dungeonCardText, plainDungeonCards } from '@rotp/asset-extraction';
import type { QuarterMagicTextsParams } from './compile.type';
import { ownLineTexts } from './own-line-texts';

const dungeonCardTexts = ({ language, ...rest }: QuarterMagicTextsParams): string[] =>
  ownLineTexts({ ...rest, text: dungeonCardText(language), plain: plainDungeonCards(language) });

export { dungeonCardTexts };
