/* @layer shared-together @kind logic */
import type { ProgressEars, ProgressEvent, ProgressList } from './progress.type';

const createProgressLog = (): { open: () => ProgressList } => {
  const events: ProgressEvent[] = [];
  const members = new Set<ProgressEars>();

  const append = (event: ProgressEvent): void => {
    if (events.some(({ by, number }) => by === event.by && number === event.number)) return;
    events.push(event);
    for (const { heard } of members) heard(event);
  };

  return {
    open: () => ({
      append,
      listen: (ears) => {
        events.forEach(ears.heard);
        members.add(ears);
        ears.caughtUp();
      },
    }),
  };
};

export { createProgressLog };
