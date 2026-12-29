/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { DARK_ROOM_OPTION_SEEDS } from '../dark-rooms/dark-room-options.constants';
import { STORY_GATE_OPTION_SEEDS } from '../story-gates/story-gate-options.constants';
import { DIGGING_GAME_KEY } from '../digging-game/digging-game.constants';
import { FOUR_SWORD_PALACE_KEY } from '../four-sword-palace/four-sword-palace.constants';
import { FLUTE_DIG_SPOT_KEY } from '../flute-dig-spot/flute-dig-spot.constants';
import { choiceSeed } from './choice-seed';
import { DUNGEON_ITEM_CHOICES } from './option-choice-sets.constants';
import { optionChoices } from './option-choices';
import { toggleSeed } from './toggle-seed';
import type { OptionSeed } from '../options.type';

const WORLD_OPTION_SEEDS: readonly OptionSeed[] = [
  toggleSeed({ key: 'include_npc_checks', displayName: msg('randomizer-world:option.include_npc_checks'), group: 'scope', synthetic: true }, true),
  toggleSeed({ key: 'include_world_items', displayName: msg('randomizer-world:option.include_world_items'), group: 'scope', synthetic: true }, true),
  toggleSeed({ key: 'dungeon_prize_shuffle', displayName: msg('randomizer-world:option.dungeon_prize_shuffle'), group: 'dungeon-items', synthetic: true }, true),
  choiceSeed({ key: 'accessibility', displayName: msg('randomizer-world:option.accessibility'), group: 'world' },
    optionChoices(['full', 0], ['items', 1], ['minimal', 2]), 'full', 'items'),
  ...DARK_ROOM_OPTION_SEEDS,
  ...STORY_GATE_OPTION_SEEDS,
  toggleSeed({ key: FLUTE_DIG_SPOT_KEY, displayName: msg('randomizer-world:option.flute_dig_spot'), group: 'world', synthetic: true }, false),
  toggleSeed({ key: DIGGING_GAME_KEY, displayName: msg('randomizer-world:option.digging_game_shuffle'), group: 'world', synthetic: true }, false),
  toggleSeed({ key: FOUR_SWORD_PALACE_KEY, displayName: msg('randomizer-world:option.four_sword_palace'), group: 'scope', synthetic: true }, false),
  choiceSeed({ key: 'big_key_shuffle', displayName: msg('randomizer-world:option.big_key_shuffle'), group: 'dungeon-items' }, DUNGEON_ITEM_CHOICES, 'original_dungeon'),
  choiceSeed({ key: 'small_key_shuffle', displayName: msg('randomizer-world:option.small_key_shuffle'), group: 'dungeon-items' }, DUNGEON_ITEM_CHOICES, 'original_dungeon'),
  toggleSeed({ key: 'key_drop_shuffle', displayName: msg('randomizer-world:option.key_drop_shuffle'), group: 'dungeon-items' }, true),
  choiceSeed({ key: 'compass_shuffle', displayName: msg('randomizer-world:option.compass_shuffle'), group: 'dungeon-items' }, DUNGEON_ITEM_CHOICES, 'original_dungeon'),
  choiceSeed({ key: 'map_shuffle', displayName: msg('randomizer-world:option.map_shuffle'), group: 'dungeon-items' }, DUNGEON_ITEM_CHOICES, 'original_dungeon'),
];

export { WORLD_OPTION_SEEDS };
