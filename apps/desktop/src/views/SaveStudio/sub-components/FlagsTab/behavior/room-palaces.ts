/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';

const state: { palaces: Map<number, number> | null } = { palaces: null };

const build = (): Map<number, number> => {
  const palaces = new Map<number, number>();
  all('screen').forEach(({ gameId: { roomIndex, palaceIndex } }) => {
    if (roomIndex !== undefined && palaceIndex !== undefined && !palaces.has(roomIndex)) palaces.set(roomIndex, palaceIndex);
  });
  return palaces;
};

/** The palace index of the dungeon that holds a room, from the screen records. Undefined for a cave or a house. */
const palaceOfRoom = (room: number): number | undefined => {
  state.palaces ??= build();
  return state.palaces.get(room);
};

export { palaceOfRoom };
