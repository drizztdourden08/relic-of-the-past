/* @layer shared-game @kind constants */
import type { CheckId } from '@rotp/game-data';
import type { DungeonItemMode } from '../dungeon-items/dungeon-item.type';
import type { HintPair, HintsMode } from './telepathic-hints.type';

const HINTS_KEY = 'hints';

const DEFAULT_HINTS: HintsMode = 'off';

const TILE_MESSAGE_IDS: readonly number[] = [
  180, 181, 184, 185, 186, 187, 191, 192, 193, 194, 195, 196, 197, 198, 377,
];

const STORYTELLER_MESSAGE_IDS: readonly number[] = [255, 257, 258, 259];

const TREE_MESSAGE_ID = 329;

const HINT_MESSAGE_IDS: readonly number[] = [...TILE_MESSAGE_IDS, ...STORYTELLER_MESSAGE_IDS, TREE_MESSAGE_ID];

const HINT_SIGN_MESSAGE_ID = 59;

const AWKWARD_CHECKS: readonly (CheckId | HintPair)[] = [
  'check-075', 'check-033', 'check-010',
  ['check-162', 'check-161'], ['check-213', 'check-214'],
  'check-137', 'check-119', 'check-178', 'check-197', 'check-254', 'check-040', 'check-046', 'check-074',
];

const HINT_PAIRS: readonly HintPair[] = AWKWARD_CHECKS.filter((place): place is HintPair => typeof place !== 'string');

const AWKWARD_HINT_COUNT = 5;

const ITEM_HINT_COUNT: Readonly<Record<Exclude<HintsMode, 'off'>, number>> = { on: 8, full: HINT_MESSAGE_IDS.length };

const FILLER_LINE_COUNT = 10;

const HINTED_KEY_MODES: ReadonlySet<DungeonItemMode> = new Set<DungeonItemMode>([
  'own_dungeons', 'own_world', 'any_world', 'different_world',
]);

export {
  AWKWARD_CHECKS, AWKWARD_HINT_COUNT, DEFAULT_HINTS, FILLER_LINE_COUNT, HINTED_KEY_MODES, HINTS_KEY, HINT_MESSAGE_IDS,
  HINT_PAIRS, HINT_SIGN_MESSAGE_ID, ITEM_HINT_COUNT,
};
