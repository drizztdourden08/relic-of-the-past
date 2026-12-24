/* @layer renderer-app @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const CHECK_KIND_DIMENSION = 'type';

const CHECK_KIND_TEXTS: Readonly<Partial<Record<string, Text>>> = {
  Chest: msg('randomizer:check-kind.chest'),
  NPC: msg('randomizer:check-kind.npc'),
  'Standing Item': msg('randomizer:check-kind.standing'),
  Boss: msg('randomizer:check-kind.boss'),
  Prize: msg('randomizer:check-kind.prize'),
  'Key Drop': msg('randomizer:check-kind.key-drop'),
  'Pot Item': msg('randomizer:check-kind.pot-item'),
  'Dig Spot': msg('randomizer:check-kind.dig'),
  'Bonk Item': msg('randomizer:check-kind.bonk'),
  Event: msg('randomizer:check-kind.event'),
  'Shop Slot': msg('randomizer:check-kind.shop-slot'),
  'Pond Slot': msg('randomizer:check-kind.pond-slot'),
};

export { CHECK_KIND_DIMENSION, CHECK_KIND_TEXTS };
