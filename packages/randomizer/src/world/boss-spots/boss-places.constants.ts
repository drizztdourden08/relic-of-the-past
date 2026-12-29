/* @layer shared-game @kind constants */
import type { DungeonId } from '@rotp/game-data';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import type { SettingPlace } from '../setting-pattern';
import type { BossPlace } from './boss-spots.type';

const BOSS_ROWS: ReadonlyArray<BossPlace & { dungeon: DungeonId }> = [
  { id: 'eastern-palace', dungeon: 'dungeon-003', location: 'check-121' },
  { id: 'desert-palace', dungeon: 'dungeon-004', location: 'check-130' },
  { id: 'tower-of-hera', dungeon: 'dungeon-005', location: 'check-140' },
  { id: 'palace-of-darkness', dungeon: 'dungeon-006', location: 'check-155' },
  { id: 'swamp-palace', dungeon: 'dungeon-007', location: 'check-166' },
  { id: 'skull-woods', dungeon: 'dungeon-008', location: 'check-191' },
  { id: 'thieves-town', dungeon: 'dungeon-009', location: 'check-180' },
  { id: 'ice-palace', dungeon: 'dungeon-010', location: 'check-202' },
  { id: 'misery-mire', dungeon: 'dungeon-011', location: 'check-215' },
  { id: 'turtle-rock', dungeon: 'dungeon-012', location: 'check-231' },
];

const BOSS_PLACES: readonly BossPlace[] = BOSS_ROWS;

const BOSS_SETTING_PLACES: readonly SettingPlace[] = BOSS_ROWS.map(({ id, dungeon }) => ({
  id, get label() { return dungeonNameText(dungeon); },
}));

export { BOSS_PLACES, BOSS_SETTING_PLACES };
