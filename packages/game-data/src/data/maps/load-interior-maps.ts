/* @layer shared-game-data @kind logic */
import { loadMapFile } from './load-map-file';
import { INTERIOR_MAP_FILES } from './maps.constants';
import type { InteriorMaps } from './maps.type';

const loadInteriorMaps = (): Promise<InteriorMaps> => loadMapFile(INTERIOR_MAP_FILES, 'interiors');

export { loadInteriorMaps };
