/* @layer shared-game @kind data */

import type { DungeonRecord } from '../../../types';

const DW_FOUR_SWORD_PALACE_DUNGEON: DungeonRecord[] = [
  {
    id: 'dungeon-014',
    gameId: { palaceIndex: 28 },
    name: 'Palace of the Four Sword',
    fileStem: 'four-sword-palace',
    items: {
      bigKey: null,
      smallKey: null,
      smallKeyCount: 0,
      map: 'item-184',
      compass: 'item-185',
    },
    roomScreenIds: [
      'screen-495', 'screen-496', 'screen-497', 'screen-498', 'screen-499', 'screen-500', 'screen-501', 'screen-502',
      'screen-503', 'screen-504', 'screen-505', 'screen-506', 'screen-507', 'screen-508', 'screen-509',
    ],
    regionIds: ['region-240', 'region-241', 'region-242', 'region-243', 'region-244', 'region-245'],
  },
];

export { DW_FOUR_SWORD_PALACE_DUNGEON };
