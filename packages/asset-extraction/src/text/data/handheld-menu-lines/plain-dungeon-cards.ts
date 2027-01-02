/* @layer shared-asset-extraction @kind logic */
import { plainLines } from '../plain-lines';
import { dungeonCardText } from './dungeon-card-text';
import type { HandheldMenuLanguage } from './handheld-menu-lines.type';

const plainDungeonCards = (language: HandheldMenuLanguage): readonly string[] => plainLines(dungeonCardText(language));

export { plainDungeonCards };
