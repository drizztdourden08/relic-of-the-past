/* @layer bridge-wasm @kind logic */
import { gameScreenIdOf, getScreen } from '@rotp/game-data';
import type { DungeonRecord } from '@rotp/game-data';
import { BLOCK_ROOM_COUNT } from './writers.constants';

const dungeonRoomIds = ({ roomScreenIds }: DungeonRecord): number[] => roomScreenIds.flatMap((screenId) => {
  const gameId = gameScreenIdOf(getScreen(screenId));
  return gameId?.kind === 'room' && gameId.room < BLOCK_ROOM_COUNT ? [gameId.room] : [];
});

export { dungeonRoomIds };
