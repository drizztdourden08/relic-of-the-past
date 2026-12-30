/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { DungeonId } from '@rotp/game-data';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { PALACE_ARENAS } from './palace-arenas.constants';
import type { ArenaFloor, ArenaId, BossArena, BossId } from './boss-arenas.type';

const DUNGEON_ROWS: ReadonlyArray<readonly [ArenaId, DungeonId, BossId, ArenaFloor]> = [
  ['eastern-palace', 'dungeon-003', 'armos', 'square'],
  ['desert-palace', 'dungeon-004', 'lanmolas', 'square'],
  ['tower-of-hera', 'dungeon-005', 'moldorm', 'round'],
  ['palace-of-darkness', 'dungeon-006', 'helmasaur', 'square'],
  ['swamp-palace', 'dungeon-007', 'arrghus', 'square'],
  ['skull-woods', 'dungeon-008', 'mothula', 'moving'],
  ['thieves-town', 'dungeon-009', 'blind', 'square'],
  ['ice-palace', 'dungeon-010', 'kholdstare', 'square'],
  ['misery-mire', 'dungeon-011', 'vitreous', 'square'],
  ['turtle-rock', 'dungeon-012', 'trinexx', 'square'],
];

const DUNGEON_ARENAS: readonly BossArena[] = DUNGEON_ROWS.map(([id, dungeon, usual, floor]) => ({
  id, dungeon, usual, floor, get label() { return dungeonNameText(dungeon); },
}));

const TOWER_ARENAS = {
  first: { id: 'tower-first', label: msg('randomizer-world:block.boss-shuffle.tower-first'), usual: 'armos', floor: 'square' },
  second: { id: 'tower-second', label: msg('randomizer-world:block.boss-shuffle.tower-second'), usual: 'lanmolas', floor: 'square' },
  third: { id: 'tower-third', label: msg('randomizer-world:block.boss-shuffle.tower-third'), usual: 'moldorm', floor: 'round' },
} as const satisfies Record<string, BossArena>;

const BOSS_ARENAS: readonly BossArena[] = [
  ...DUNGEON_ARENAS, TOWER_ARENAS.first, TOWER_ARENAS.second, TOWER_ARENAS.third,
  PALACE_ARENAS.arrghus, PALACE_ARENAS.mothula, PALACE_ARENAS.blind, PALACE_ARENAS.helmasaur,
];

export { BOSS_ARENAS, TOWER_ARENAS };
