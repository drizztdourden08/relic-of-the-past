/* @layer shared-game @kind logic */
import type { ScreenRecord } from '../../../data';
import { EXTRA_DUNGEON_FIRST_ROOM, EXTRA_DUNGEON_NAME } from './extra-dungeon-name.constants';

const extraDungeonName = (screen: ScreenRecord | undefined): string | undefined => {
  const room = screen?.gameId.roomIndex ?? 0;
  return room >= EXTRA_DUNGEON_FIRST_ROOM ? EXTRA_DUNGEON_NAME : undefined;
};

export { extraDungeonName };
