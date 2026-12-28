/* @layer shared-game @kind constants */
import { DUNGEON_ITEMS } from '../records/sprite-targets/items/dungeon';
import { GEAR_ITEMS } from '../records/sprite-targets/items/gear';
import { MAGIC_ITEMS } from '../records/sprite-targets/items/magic';
import { PICKUP_ITEMS } from '../records/sprite-targets/items/pickups';
import { TOOL_ITEMS } from '../records/sprite-targets/items/tools';
import { WEAPON_ITEMS } from '../records/sprite-targets/items/weapons';
import { charactersIn } from './characters-in';
import { itemTarget } from './item-target';
import type { SpriteTargetRecord } from './types';

const SPRITE_TARGETS: readonly SpriteTargetRecord[] = [
  ...charactersIn(import.meta.glob('../records/sprite-targets/people/*.ts', { eager: true })),
  ...charactersIn(import.meta.glob('../records/sprite-targets/animals/*.ts', { eager: true })),
  ...charactersIn(import.meta.glob('../records/sprite-targets/enemies/*.ts', { eager: true })),
  ...charactersIn(import.meta.glob('../records/sprite-targets/bosses/*.ts', { eager: true })),
  ...charactersIn(import.meta.glob('../records/sprite-targets/objects/*.ts', { eager: true })),
  ...[...WEAPON_ITEMS, ...MAGIC_ITEMS, ...TOOL_ITEMS, ...GEAR_ITEMS, ...DUNGEON_ITEMS, ...PICKUP_ITEMS].map(itemTarget),
];

export { SPRITE_TARGETS };
