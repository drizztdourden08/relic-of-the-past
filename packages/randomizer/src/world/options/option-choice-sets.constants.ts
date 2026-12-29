/* @layer shared-game @kind constants */
import { optionChoices } from './option-choices';

const DUNGEON_ITEM_CHOICES = optionChoices(
  ['original_dungeon', 0], ['own_dungeons', 1], ['own_world', 2], ['any_world', 3],
  ['different_world', 4], ['start_with', 6],
);

const SMALL_KEY_CHOICES = [...DUNGEON_ITEM_CHOICES, ...optionChoices(['universal', 5])];

export { DUNGEON_ITEM_CHOICES, SMALL_KEY_CHOICES };
