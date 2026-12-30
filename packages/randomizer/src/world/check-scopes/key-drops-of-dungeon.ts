/* @layer shared-game @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId, DungeonId } from '@rotp/game-data';

const keyDropsOfDungeon = (dungeon: DungeonId): readonly CheckId[] => all('check')
  .filter(({ scope, dungeonId }) => scope === 'key-drop' && dungeonId === dungeon)
  .map(({ id }) => id);

export { keyDropsOfDungeon };
