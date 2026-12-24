/* @layer renderer-app @kind logic */
import type { DevGameState } from '@rotp/game-core';
import { find } from '@rotp/game-data';

const sharingScreens = ({ gameId }: DevGameState): string[] => {
  if (gameId.kind !== 'room' || gameId.palace !== undefined) return [];
  return find('screen', ({ gameId: { roomIndex, palaceIndex } }) => roomIndex === gameId.room && palaceIndex === undefined)
    .map(({ id }) => id);
};

const checkPlaces = (state: DevGameState): ReadonlySet<string> => {
  const { screenId, gameId, area } = state;
  const own = gameId.kind === 'room' ? `room:${gameId.room}` : `overworld:${gameId.screen}`;
  return new Set([
    own,
    ...(screenId === null ? [] : [screenId]),
    ...(area === null ? [] : [`overworld:${area}`]),
    ...sharingScreens(state),
  ]);
};

export { checkPlaces };
