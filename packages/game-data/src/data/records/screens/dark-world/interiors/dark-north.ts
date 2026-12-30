/* @layer shared-game @kind data */

import type { ScreenRecord } from '../../../../types';

const DW_INTERIORS_DARK_NORTH_SCREENS: ScreenRecord[] = [
  {
    id: 'screen-484',
    gameId: { roomIndex: 278, entranceId: 99 },
    kind: 'interior',
    world: 'dark',
    interiorKind: 'fairy',
    name: 'Pyramid Fairy',
    areaId: 'area-006',
    locationId: 'location-022',
    regionId: 'region-147',
    tags: ['tag-003', 'tag-024'],
    spawns: [
      { actorId: 'actor-198', tile: { x: 46, y: 48 } },
    ],
  },
  {
    id: 'screen-471',
    gameId: { roomIndex: 274, entranceId: 90 },
    kind: 'interior',
    world: 'dark',
    interiorKind: 'hint',
    name: 'Storyteller at the Dark Sanctuary',
    areaId: 'area-006',
    locationId: 'location-007',
    regionId: 'region-152',
    tags: ['tag-002', 'tag-024'],
    spawns: [
      { actorId: 'actor-165', tile: { x: 14, y: 20 } },
      { actorId: 'actor-230', tile: { x: 46, y: 40 } },
    ],
  },
];

export { DW_INTERIORS_DARK_NORTH_SCREENS };
