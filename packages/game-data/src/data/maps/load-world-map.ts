/* @layer shared-game-data @kind logic */
import { loadMapFile } from './load-map-file';
import { WORLD_MAP_FILES } from './maps.constants';
import type { WorldMap, WorldMapKey } from './maps.type';

const loadWorldMap = (key: WorldMapKey): Promise<WorldMap> => loadMapFile(WORLD_MAP_FILES, `world-${key}`);

export { loadWorldMap };
