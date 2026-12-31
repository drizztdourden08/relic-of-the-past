/* @layer shared-asset-extraction @kind constants */
import type { CardDungeon } from './dungeon-cards.type';

const CARD_DUNGEONS: readonly CardDungeon[] = [
  { name: 'eastern-palace' },
  { name: 'desert-palace' },
  { name: 'tower-of-hera' },
  { name: 'palace-of-darkness', level: 1 },
  { name: 'swamp-palace', level: 2 },
  { name: 'skull-woods', level: 3 },
  { name: 'thieves-town', level: 4 },
  { name: 'ice-palace', level: 5 },
  { name: 'misery-mire', level: 6 },
  { name: 'turtle-rock', level: 7 },
  { name: 'ganons-tower', level: 8 },
];

export { CARD_DUNGEONS };
