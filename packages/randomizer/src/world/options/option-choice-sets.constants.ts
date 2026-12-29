/* @layer shared-game @kind constants */
import { optionChoices } from './option-choices';

const DUNGEON_ITEM_CHOICES = optionChoices(
  ['original_dungeon', 0], ['own_dungeons', 1], ['own_world', 2], ['any_world', 3],
);

export { DUNGEON_ITEM_CHOICES };
