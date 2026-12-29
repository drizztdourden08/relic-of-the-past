/* @layer shared-game @kind logic */
import { CHESTS_IN_ROOM, DIGS_PER_SECOND } from '../minigame-games.constants';
import type { MinigameId } from '../minigame.type';

/** The rounds it takes to read a list up to `place`. */
const roundsOf = (game: MinigameId, place: number, { chests, seconds }: { chests: number; seconds: number }): number => {
  const inRoom = CHESTS_IN_ROOM[game];
  const perRound = inRoom === undefined ? Math.floor(seconds * DIGS_PER_SECOND) : Math.min(chests, inRoom);
  return Math.ceil(place / Math.max(perRound, 1));
};

export { roundsOf };
