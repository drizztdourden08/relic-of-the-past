/* @layer shared-game @kind logic */
import type { FileTarget, ScreenHome } from './record-file-targets.type';
import { AREA_FOLDERS, EXTRA_DUNGEON, PLACELESS } from './layout.constants';
import { dungeonFloorFile } from './dungeon-floor-file';
import { dungeonForScreen } from './dungeon-for-screen';
import { isExtraDungeonRoom } from './is-extra-dungeon-room';

const screenBucket = (screen: ScreenHome): FileTarget => {
  if (screen.kind === 'dungeon') {
    const dungeon = dungeonForScreen(screen);
    if (!dungeon) return { relativePath: null, unresolved: 'no dungeon record covers this palace index' };
    return dungeonFloorFile(dungeon, screen.position?.floor);
  }
  if (isExtraDungeonRoom(screen)) return { relativePath: `interiors/${EXTRA_DUNGEON.fileStem}` };
  const folder = AREA_FOLDERS[screen.areaId];
  if (!folder || screen.interiorKind === 'special') return { relativePath: PLACELESS };
  return { relativePath: `${screen.kind === 'overworld' ? 'overworld' : 'interiors'}/${folder}` };
};

export { screenBucket };
