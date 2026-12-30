/* @layer shared-game @kind constants */
import { MAP_SCREEN_CELLS } from '../../data';
import type { SpecialPlace } from './map-view.type';

const HALF_SCREEN = MAP_SCREEN_CELLS / 2;

const CELL_PX = 8;

const SPECIAL_PLACES: readonly SpecialPlace[] = [
  { screens: [0x80], from: 0, to: HALF_SCREEN, tall: MAP_SCREEN_CELLS, regionId: null },
  { screens: [0x80], from: HALF_SCREEN, to: MAP_SCREEN_CELLS, tall: HALF_SCREEN, regionId: 'region-008' },
  { screens: [0x81, 0x82, 0x89, 0x8a], from: 0, to: MAP_SCREEN_CELLS, tall: MAP_SCREEN_CELLS, regionId: null },
  { screens: [0x88], from: 0, to: MAP_SCREEN_CELLS, tall: MAP_SCREEN_CELLS, regionId: null },
];

export { CELL_PX, SPECIAL_PLACES };
