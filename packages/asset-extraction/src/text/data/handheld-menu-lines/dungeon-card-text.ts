/* @layer shared-asset-extraction @kind logic */
import { CARD_DUNGEONS } from './dungeon-cards.constants';
import { CARD_LEVEL_WORDS } from './dungeon-card-levels.constants';
import { DUNGEON_CARD_NAMES } from './dungeon-card-names.constants';
import type { HandheldMenuLanguage, NamedLines } from './handheld-menu-lines.type';

const dungeonCardText = (language: HandheldMenuLanguage): NamedLines => ({
  lines: CARD_DUNGEONS.map(({ name, level }) => (
    level === undefined ? `[2] [@${name}]` : ` ${CARD_LEVEL_WORDS[language]} ${level}[2] [@${name}]`
  )),
  names: DUNGEON_CARD_NAMES[language],
});

export { dungeonCardText };
