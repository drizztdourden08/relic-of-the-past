/* @layer shared-game @kind logic */
import type { ScreenHome } from './record-file-targets.type';
import { EXTRA_DUNGEON } from './layout.constants';

const isExtraDungeonRoom = (screen: Pick<ScreenHome, 'gameId'>): boolean =>
  (screen.gameId.roomIndex ?? 0) >= EXTRA_DUNGEON.firstRoom;

export { isExtraDungeonRoom };
