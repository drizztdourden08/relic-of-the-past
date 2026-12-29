/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';

const CHOICE_LABELS: Readonly<Record<string, Message>> = {
  original_dungeon: msg('randomizer-world:choice.original_dungeon'),
  own_dungeons: msg('randomizer-world:choice.own_dungeons'),
  own_world: msg('randomizer-world:choice.own_world'),
  any_world: msg('randomizer-world:choice.any_world'),
  different_world: msg('randomizer-world:choice.different_world'),
  start_with: msg('randomizer-world:choice.start_with'),
  universal: msg('randomizer-world:choice.universal'),
  off: msg('randomizer-world:choice.off'),
  on: msg('randomizer-world:choice.on'),
  full: msg('randomizer-world:choice.full'),
  items: msg('randomizer-world:choice.items'),
  minimal: msg('randomizer-world:choice.minimal'),
  normal: msg('randomizer-world:choice.normal'),
  half: msg('randomizer-world:choice.half'),
  quarter: msg('randomizer-world:choice.quarter'),
};

export { CHOICE_LABELS };
