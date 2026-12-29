/* @layer shared-game @kind data */

import type { CheckRecord } from '../../../types';

const FOUR_SWORD_PALACE_CHECKS: CheckRecord[] = [
  {
    id: 'check-659',
    gameId: { bufferIndex: 32, mask: 1 },
    kind: 'standing',
    screenId: 'screen-498',
    regionId: 'region-241',
    name: 'Palace of the Four Sword - Arrghus Pedestal',
    vanillaItemIds: ['item-180'],
  },
  {
    id: 'check-660',
    gameId: { bufferIndex: 32, mask: 2 },
    kind: 'standing',
    screenId: 'screen-505',
    regionId: 'region-244',
    name: 'Palace of the Four Sword - Helmasaur King Pedestal',
    vanillaItemIds: ['item-181'],
  },
  {
    id: 'check-661',
    gameId: { bufferIndex: 32, mask: 4 },
    kind: 'standing',
    screenId: 'screen-503',
    regionId: 'region-243',
    name: 'Palace of the Four Sword - Mothula Pedestal',
    vanillaItemIds: ['item-182'],
  },
  {
    id: 'check-662',
    gameId: { bufferIndex: 32, mask: 8 },
    kind: 'standing',
    screenId: 'screen-501',
    regionId: 'region-242',
    name: 'Palace of the Four Sword - Blind Pedestal',
    vanillaItemIds: ['item-183'],
  },
  {
    id: 'check-663',
    gameId: { bufferIndex: 32, mask: 16 },
    kind: 'standing',
    screenId: 'screen-507',
    regionId: 'region-245',
    name: 'Palace of the Four Sword - Dark Links',
    vanillaItemIds: [],
  },
  {
    id: 'check-664',
    gameId: { roomId: 647, chestIndex: 0 },
    kind: 'chest',
    screenId: 'screen-508',
    regionId: 'region-240',
    dungeonId: 'dungeon-014',
    name: 'Palace of the Four Sword - Map Chest',
    vanillaItemIds: ['item-184'],
  },
  {
    id: 'check-665',
    gameId: { roomId: 649, chestIndex: 0 },
    kind: 'chest',
    screenId: 'screen-509',
    regionId: 'region-240',
    dungeonId: 'dungeon-014',
    name: 'Palace of the Four Sword - Compass Chest',
    vanillaItemIds: ['item-185'],
  },
];

export { FOUR_SWORD_PALACE_CHECKS };
