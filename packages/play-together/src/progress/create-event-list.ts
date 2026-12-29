/* @layer shared-together @kind logic */
import { createRecord } from './create-record';
import { foundItems } from './found-items';
import type { EventList, ProgressChange, ProgressEvent, ProgressRecord, ProgressSetup } from './progress.type';
import { readProgressEvent } from './read-progress-event';

const createEventList = ({ me, list, choices, onFound }: Pick<ProgressSetup, 'me' | 'list' | 'choices' | 'onFound'>): EventList => {
  const events: ProgressEvent[] = [];
  let waiting: ProgressEvent[] = [];
  let folded: ProgressRecord | null = null;
  let number = 0;
  let isCaughtUp = false;
  let hasHeard = false;

  const record = (): ProgressRecord => {
    if (folded !== null) return folded;
    folded = createRecord(choices);
    [...events, ...waiting].forEach(folded.add);
    return folded;
  };

  list.listen({
    heard: (sent) => {
      const event = readProgressEvent(sent, choices);
      if (event === null || events.some(({ by, number: known }) => by === event.by && known === event.number)) return;
      const before = isCaughtUp && event.by !== me ? record() : null;
      events.push(event);
      if (event.by === me) number = Math.max(number, event.number + 1);
      waiting = waiting.filter((own) => event.by !== me || own.number !== event.number);
      folded = null;
      hasHeard = true;
      const items = before === null ? [] : foundItems(event, before, record());
      if (items.length > 0) onFound?.(event.by, items);
    },
    caughtUp: () => {
      isCaughtUp = true;
      hasHeard = true;
      waiting.forEach(list.append);
    },
  });

  return {
    isCaughtUp: () => isCaughtUp,
    takeHeard: () => {
      const had = hasHeard;
      hasHeard = false;
      return had;
    },
    lookAgain: () => { hasHeard = true; },
    record,
    send: (changes: readonly ProgressChange[]) => {
      if (changes.length === 0) return;
      const event = { by: me, number, changes };
      number += 1;
      record().add(event);
      waiting = [...waiting, event];
      list.append(event);
    },
  };
};

export { createEventList };
