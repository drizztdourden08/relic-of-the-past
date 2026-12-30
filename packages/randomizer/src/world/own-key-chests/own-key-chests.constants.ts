/* @layer shared-game @kind constants */
import type { DungeonId } from '@rotp/game-data';
import type { LocationKey } from '../location-key.type';

const SMALL_KEY_CHESTS: readonly { chest: LocationKey; dungeon: DungeonId }[] = [
  { chest: 'check-137', dungeon: 'dungeon-005' },
  { chest: 'check-145', dungeon: 'dungeon-006' },
  { chest: 'check-154', dungeon: 'dungeon-006' },
  { chest: 'check-178', dungeon: 'dungeon-009' },
  { chest: 'check-224', dungeon: 'dungeon-012' },
];

const BIG_KEY_CHESTS: readonly LocationKey[] = ['check-159', 'check-186'];

const KEYS_NEVER_PLACED: ReadonlySet<string> = new Set(['start_with', 'universal']);

export { BIG_KEY_CHESTS, KEYS_NEVER_PLACED, SMALL_KEY_CHESTS };
