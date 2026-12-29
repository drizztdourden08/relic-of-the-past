/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';

/** The rooms the game uses for more than one house or cave. */
const findSharedRooms = (): ReadonlySet<number> => {
  const met = new Set<number>();
  const shared = new Set<number>();
  for (const { gameId } of all('screen')) {
    if (gameId.roomIndex === undefined || gameId.palaceIndex !== undefined) continue;
    if (met.has(gameId.roomIndex)) shared.add(gameId.roomIndex);
    met.add(gameId.roomIndex);
  }
  return shared;
};

let rooms: ReadonlySet<number> | null = null;

const isSharedRoom = (room: number): boolean => {
  rooms ??= findSharedRooms();
  return rooms.has(room);
};

export { isSharedRoom };
