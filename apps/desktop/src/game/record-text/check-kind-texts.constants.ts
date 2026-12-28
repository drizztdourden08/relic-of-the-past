/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const CHECK_KIND_DIMENSION = 'type';

const CHECK_KIND_TEXTS: Readonly<Partial<Record<string, Text>>> = {
  Chest: msg('randomizer-rotp:check-kind.chest'),
  NPC: msg('randomizer-rotp:check-kind.npc'),
  'Standing Item': msg('randomizer-rotp:check-kind.standing'),
  Boss: msg('randomizer-rotp:check-kind.boss'),
  Prize: msg('randomizer-rotp:check-kind.prize'),
  'Key Drop': msg('randomizer-rotp:check-kind.key-drop'),
  'Pot Item': msg('randomizer-rotp:check-kind.pot-item'),
  'Dig Spot': msg('randomizer-rotp:check-kind.dig'),
  'Bonk Item': msg('randomizer-rotp:check-kind.bonk'),
  Event: msg('randomizer-rotp:check-kind.event'),
  'Shop Slot': msg('randomizer-rotp:check-kind.shop-slot'),
  'Pond Slot': msg('randomizer-rotp:check-kind.pond-slot'),
};

export { CHECK_KIND_DIMENSION, CHECK_KIND_TEXTS };
