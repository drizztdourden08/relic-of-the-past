/* @layer shared-game @kind constants */
import { dungeonNameText } from '../display-names/dungeon-name-text';
import type { SettingPlace } from '../setting-pattern';

const MIRE = 'misery-mire';
const TURTLE_ROCK = 'turtle-rock';

const MEDALLION_PLACES: readonly SettingPlace[] = [
  { id: MIRE, get label() { return dungeonNameText('dungeon-011'); } },
  { id: TURTLE_ROCK, get label() { return dungeonNameText('dungeon-012'); } },
];

export { MEDALLION_PLACES, MIRE, TURTLE_ROCK };
