/* @layer shared-asset-extraction @kind logic */
import { dungeonCardText } from './dungeon-card-text';
import type { HandheldMenuLanguage } from './handheld-menu-lines.type';

const plainDungeonCards = (language: HandheldMenuLanguage): readonly string[] => {
  const { lines, names } = dungeonCardText(language);
  return lines.map((line) => (
    Object.entries(names).reduce((text, [key, name]) => text.replaceAll(`[@${key}]`, name), line)
  ));
};

export { plainDungeonCards };
