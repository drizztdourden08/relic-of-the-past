/* @layer shared-game-data @kind logic */
import { loadMapFile } from './load-map-file';
import { DUNGEON_MAP_FILES } from './maps.constants';
import type { DungeonMap, DungeonMapKey } from './maps.type';

const loadDungeonMap = (key: DungeonMapKey): Promise<DungeonMap> => loadMapFile(DUNGEON_MAP_FILES, key);

export { loadDungeonMap };
