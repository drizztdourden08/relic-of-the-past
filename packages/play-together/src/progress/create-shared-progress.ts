/* @layer shared-together @kind logic */
import { createRecord } from './create-record';
import { findCauses } from './find-causes';
import { findMissing } from './find-missing';
import { findNews } from './find-news';
import { START_CAUSE } from './progress.constants';
import type { ProgressChange, ProgressEvent, ProgressRecord, ProgressSetup, SharedProgress } from './progress.type';
import { readProgressEvent } from './read-progress-event';
import { sameBytes } from './same-bytes';
import { sharedPlaces } from './shared-places';
import { sharedValue } from './shared-value';

const createSharedProgress = ({ me, game, list, choices }: ProgressSetup): SharedProgress => {
  const counters = sharedPlaces(choices).filter(({ merge }) => merge === 'change').map(({ at }) => at);
  const events: ProgressEvent[] = [];
  let waiting: ProgressEvent[] = [];
  let record = createRecord(choices);
  let number = 0;
  let isCaughtUp = false;
  let hasHeard = false;
  let before: Uint8Array | null = null;
  let counted: ReadonlyMap<number, number> = new Map();

  const rebuilt = (): ProgressRecord => {
    const next = createRecord(choices);
    [...events, ...waiting].forEach(next.add);
    return next;
  };

  list.listen({
    heard: (sent) => {
      const event = readProgressEvent(sent, choices);
      if (event === null || events.some(({ by, number: known }) => by === event.by && known === event.number)) return;
      events.push(event);
      if (event.by === me) number = Math.max(number, event.number + 1);
      waiting = waiting.filter((own) => event.by !== me || own.number !== event.number);
      record = rebuilt();
      hasHeard = true;
    },
    caughtUp: () => {
      isCaughtUp = true;
      waiting.forEach(list.append);
    },
  });

  const send = (changes: readonly ProgressChange[]): void => {
    if (changes.length === 0) return;
    const event = { by: me, number, changes };
    number += 1;
    waiting = [...waiting, event];
    record.add(event);
    list.append(event);
  };

  const count = (block: Uint8Array): ReadonlyMap<number, number> => {
    const values = new Map(counted);
    for (const at of counters) {
      const value = sharedValue(block, at);
      if (value !== null) values.set(at, value);
    }
    return values;
  };

  const start = (block: Uint8Array): void => {
    counted = count(block);
    if (record.hasStart()) return;
    send(counters.map((at) => ({ at, value: counted.get(at) ?? 0, causes: [START_CAUSE] })));
  };

  return {
    tick: () => {
      const block = isCaughtUp ? game.read()?.slice() : undefined;
      if (block === undefined || (!hasHeard && before !== null && sameBytes(block, before))) return;
      hasHeard = false;
      if (before === null) start(block);
      send(findNews({ block, record, counted, causes: findCauses(before ?? block, block, game, choices), choices }));
      const steps = findMissing(block, record, choices);
      const isTaken = steps.length > 0 && game.apply(steps);
      before = (isTaken ? game.read()?.slice() : undefined) ?? block;
      counted = count(before);
      hasHeard = steps.length > 0;
    },
    reloaded: () => { before = null; },
  };
};

export { createSharedProgress };
