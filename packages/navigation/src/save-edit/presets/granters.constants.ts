/* @layer bridge-wasm @kind constants */
import { grantDungeonItem } from './grant-dungeon-item';
import { grantHeart } from './grant-heart';
import { grantPrize } from './grant-prize';
import type { Granter } from './preset.type';

const OTHER_GRANTERS: readonly Granter[] = [grantDungeonItem, grantPrize, grantHeart];

export { OTHER_GRANTERS };
