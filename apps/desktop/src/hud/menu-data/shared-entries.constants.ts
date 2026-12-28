/* @layer renderer-hud @kind constants */
import { SHARED_SLOT } from '@rotp/game-data';
import type { SharedEntry } from './menu-data.type';

const BOOMERANG_ITEM = 2;
const RED_BOOMERANG = 'red-boomerang';
const BLUE_BOOMERANG_RECORD = 'item-013';
const RED_BOOMERANG_RECORD = 'item-043';
const BOTH_BOOMERANGS = SHARED_SLOT.blueBoomerang | SHARED_SLOT.redBoomerang;

const SHARED_ENTRIES: Readonly<Record<string, SharedEntry>> = {
  'boomerang': { hudItem: BOOMERANG_ITEM, value: 1 },
  [RED_BOOMERANG]: { hudItem: BOOMERANG_ITEM, value: 2 },
  'mushroom': { hudItem: 5, value: 1 },
  'magic-powder': { hudItem: 5, value: 2 },
};

export { BLUE_BOOMERANG_RECORD, BOOMERANG_ITEM, BOTH_BOOMERANGS, RED_BOOMERANG, RED_BOOMERANG_RECORD, SHARED_ENTRIES };
