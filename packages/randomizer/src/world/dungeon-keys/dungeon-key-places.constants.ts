/* @layer shared-game @kind constants */
import type { DungeonId } from '@rotp/game-data';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import type { SettingPlace } from '../setting-pattern';

const DUNGEON_BY_PLACE = {
  'hyrule-castle': 'dungeon-001',
  'eastern-palace': 'dungeon-003',
  'desert-palace': 'dungeon-004',
  'tower-of-hera': 'dungeon-005',
  'castle-tower': 'dungeon-002',
  'palace-of-darkness': 'dungeon-006',
  'swamp-palace': 'dungeon-007',
  'skull-woods': 'dungeon-008',
  'thieves-town': 'dungeon-009',
  'ice-palace': 'dungeon-010',
  'misery-mire': 'dungeon-011',
  'turtle-rock': 'dungeon-012',
  'ganons-tower': 'dungeon-013',
} as const satisfies Record<string, DungeonId>;

const DUNGEON_KEY_PLACES: ReadonlyArray<readonly [string, DungeonId]> = Object.entries(DUNGEON_BY_PLACE);

const DUNGEON_KEY_SETTING_PLACES: readonly SettingPlace[] = DUNGEON_KEY_PLACES.map(([id, dungeon]) => ({
  id, get label() { return dungeonNameText(dungeon); },
}));

export { DUNGEON_KEY_PLACES, DUNGEON_KEY_SETTING_PLACES };
