/* @layer shared-game @kind logic */
import { checkIdOfLocation } from '../world/location-record';
import { canPlayCheck } from './can-play-check';
import { normalPlayWorld } from './normal-play-world';
import { stateAfterPlay } from './state-after-play';
import type { CheckId } from '@rotp/game-data';

const normalPlayOrder = (isAhead: (id: CheckId) => boolean): readonly CheckId[] => {
  const play = normalPlayWorld();
  const locations = [...play.world.locationsByKey.keys()].flatMap((key) => checkIdOfLocation(key) ?? []);
  let waiting = [...new Set([...locations, ...play.world.eventsByKey.keys()])].filter((id) => !isAhead(id));
  const played: CheckId[] = [];
  for (;;) {
    const state = stateAfterPlay(play, played);
    const open = waiting.filter((id) => canPlayCheck(play.world, state, id));
    if (open.length === 0) return played;
    played.push(...open);
    waiting = waiting.filter((id) => !open.includes(id));
  }
};

export { normalPlayOrder };
