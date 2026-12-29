/* @layer shared-game @kind logic */
import { findOne } from '../facade';
import type { FileTarget, RegionHome } from './record-file-targets.type';
import { EXTRA_DUNGEON } from './layout.constants';
import { isExtraDungeonRoom } from './is-extra-dungeon-room';
import { worldFolder } from './world-folder';

const regionRecordFile = (region: RegionHome): FileTarget => {
  const folder = `regions/${worldFolder(region.world)}`;
  const { id, dungeonId } = region;
  if (dungeonId) {
    const dungeon = findOne('dungeon', d => d.id === dungeonId);
    if (!dungeon) return { relativePath: null, unresolved: `unknown dungeon ${dungeonId}` };
    return { relativePath: `${folder}/${dungeon.fileStem}.ts` };
  }
  if (region.type === 'dungeon') {
    return { relativePath: null, unresolved: 'a dungeon region that names no dungeon is filed by hand' };
  }
  if (id && findOne('screen', s => s.regionId === id && isExtraDungeonRoom(s))) {
    return { relativePath: `${folder}/${EXTRA_DUNGEON.fileStem}.ts` };
  }
  return { relativePath: `${folder}/${region.type === 'cave' ? 'interiors' : 'overworld'}.ts` };
};

export { regionRecordFile };
