/* @layer bridge-wasm @kind logic */
import { gameScreenIdOf, getScreen } from '@rotp/game-data';
import type { DungeonRecord } from '@rotp/game-data';
import { BLOCK_ROOM_COUNT } from './writers.constants';

/** The game's room numbers of a dungeon's screens, each one a word of the save block. */
const dungeonRoomIds = ({ roomScreenIds }: DungeonRecord): number[] => roomScreenIds.flatMap((screenId) => {
  const screen = getScreen(screenId);
  const gameId = screen ? gameScreenIdOf(screen) : null;
  return gameId !== null && gameId.kind === 'room' && gameId.room < BLOCK_ROOM_COUNT ? [gameId.room] : [];
});

export { dungeonRoomIds };
