/* @layer bridge-wasm @kind logic */
import { findOne, gameScreenIdOf } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { CHECK_AREAS } from './overworld-screens.constants';

const checkPlace = ({ id, gameId, screenId }: CheckRecord): string | undefined => {
  const screen = findOne('screen', (record) => record.id === screenId);
  if (screen && gameScreenIdOf(screen)) return screenId;
  const area = gameId.owScreen ?? CHECK_AREAS[id];
  if (area !== undefined) return `overworld:${area}`;
  return gameId.roomId === undefined ? screenId : `room:${gameId.roomId}`;
};

export { checkPlace };
