/* @layer packages @kind constants */
import type { RacePlace } from './race-places.type';

const STATE_ORDER: Readonly<Record<RacePlace['state'], number>> = {
  finished: 0, running: 1, paused: 1, ready: 2, waiting: 2, hidden: 2, unfinished: 3, forfeit: 3, removed: 4,
};

export { STATE_ORDER };
