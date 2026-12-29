/* @layer shared-together @kind logic */
import { continues } from './continues';
import { createEventList } from './create-event-list';
import { createTally } from './create-tally';
import { findCauses } from './find-causes';
import { findMissing } from './find-missing';
import { findNews } from './find-news';
import { START_CAUSE } from './progress.constants';
import type { ProgressSetup, SharedProgress } from './progress.type';
import { sameBytes } from './same-bytes';
import { settle } from './settle';
import { sharedPlaces } from './shared-places';

const createSharedProgress = ({ me, game, list, choices, onFound, onKept, resume = null }: ProgressSetup): SharedProgress => {
  const places = sharedPlaces(choices);
  const counted = places.filter(({ merge }) => merge === 'change' || merge === 'steps').map(({ at }) => at);
  const climbing = new Set(places.filter(({ merge }) => merge === 'steps').map(({ at }) => at));
  const events = createEventList({ me, list, choices, onFound });
  const tally = createTally(places);
  let kept = resume;
  let before: Uint8Array | null = null;

  const start = (block: Uint8Array): Uint8Array => {
    const hasStart = events.record().hasStart();
    const from = kept !== null && hasStart && continues(kept, block) ? kept : block;
    kept = null;
    tally.restart(from);
    if (!hasStart) events.send(counted.map((at) => ({ at, value: tally.last(at) ?? 0, causes: [START_CAUSE] })));
    return from;
  };

  const report = (last: Uint8Array, block: Uint8Array): void => {
    const news = findNews({ block, record: events.record(), tally, causes: findCauses(last, block, game), places, isFirst: before === null });
    events.send(news);
    tally.rise(news.filter(({ at }) => climbing.has(at)));
  };

  const take = (block: Uint8Array): Uint8Array => {
    const steps = findMissing(block, events.record(), tally, places);
    if (steps.length === 0) return block;
    if (!game.apply(steps)) {
      events.lookAgain();
      return block;
    }
    settle(steps, events.record(), tally, places);
    return game.read()?.slice() ?? block;
  };

  return {
    tick: () => {
      const block = events.isCaughtUp() ? game.read()?.slice() : undefined;
      if (block === undefined) return;
      const isSame = before !== null && sameBytes(block, before);
      if (!events.takeHeard() && isSame) return;
      report(before !== null && continues(before, block) ? before : start(block), block);
      before = take(block);
      tally.note(before);
      onKept?.(before);
    },
    reloaded: () => {
      before = null;
      kept = null;
    },
  };
};

export { createSharedProgress };
