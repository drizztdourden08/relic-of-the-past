/* @layer shared-asset-extraction @kind logic */
import type { HandheldMenuLanguage } from './handheld-menu-lines.type';
import { HANDHELD_MENU_PLACE } from './handheld-menu-place.constants';
import { plainDungeonCards } from './plain-dungeon-cards';
import { SAVE_MENU_LINES } from './save-menu-lines.constants';

const withHandheldMenuLines = (
  before: readonly string[], language: HandheldMenuLanguage, cards: readonly string[] = plainDungeonCards(language),
): readonly string[] => {
  const free = HANDHELD_MENU_PLACE - before.length;
  if (free < 0) throw new Error(`the menu lines stand at ${HANDHELD_MENU_PLACE}, but ${before.length} lines come before them`);
  return [...before, ...Array.from({ length: free }, () => ''), ...SAVE_MENU_LINES[language], ...cards];
};

export { withHandheldMenuLines };
