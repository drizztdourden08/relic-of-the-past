/* @layer shared-game @kind constants */
import { AGAHNIM } from '../records/sprite-targets/agahnim';
import { BLACKSMITHS } from '../records/sprite-targets/blacksmiths';
import { FORTUNE_TELLER } from '../records/sprite-targets/fortune-teller';
import { DUNGEON_ITEMS } from '../records/sprite-targets/items/dungeon';
import { GEAR_ITEMS } from '../records/sprite-targets/items/gear';
import { MAGIC_ITEMS } from '../records/sprite-targets/items/magic';
import { PICKUP_ITEMS } from '../records/sprite-targets/items/pickups';
import { TOOL_ITEMS } from '../records/sprite-targets/items/tools';
import { WEAPON_ITEMS } from '../records/sprite-targets/items/weapons';
import { PRIEST } from '../records/sprite-targets/priest';
import { SAHASRAHLA } from '../records/sprite-targets/sahasrahla';
import { SICK_KID } from '../records/sprite-targets/sick-kid';
import { UNCLE } from '../records/sprite-targets/uncle';
import { WITCH } from '../records/sprite-targets/witch';
import { itemTarget } from './item-target';
import { personTarget } from './person-target';
import type { SpriteTargetRecord } from './types';

const SPRITE_TARGETS: readonly SpriteTargetRecord[] = [
  ...[AGAHNIM, UNCLE, PRIEST, SAHASRAHLA, SICK_KID, FORTUNE_TELLER, WITCH, BLACKSMITHS].map(personTarget),
  ...[...WEAPON_ITEMS, ...MAGIC_ITEMS, ...TOOL_ITEMS, ...GEAR_ITEMS, ...DUNGEON_ITEMS, ...PICKUP_ITEMS].map(itemTarget),
];

export { SPRITE_TARGETS };
