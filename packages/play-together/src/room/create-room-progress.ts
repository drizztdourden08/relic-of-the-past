/* @layer shared-together @kind logic */
import { createSharedProgress } from '../progress/create-shared-progress';
import type { ProgressEars, SharedProgress } from '../progress/progress.type';
import { readRoomRules } from './read-room-rules';
import type { RoomRules, RoomSetup } from './room.type';

const progressOf = (entry: unknown): unknown => (typeof entry === 'object' && entry !== null && 'progress' in entry ? entry.progress : null);

const createRoomProgress = ({ me, game, list, rules, memory, onRules, onFound }: RoomSetup): SharedProgress => {
  let hasRules = false;
  let isCaughtUp = false;
  let shared: SharedProgress | null = null;
  let ears: ProgressEars | null = null;

  const open = (chosen: RoomRules): void => {
    hasRules = true;
    onRules(chosen);
    if (chosen.groups.length === 0) return;
    shared = createSharedProgress({
      me,
      game,
      choices: chosen,
      list: {
        append: (event) => list.append({ progress: event }),
        listen: (listener) => { ears = listener; },
      },
      resume: memory.read(chosen.id),
      onKept: (block) => memory.write(chosen.id, block),
      onFound,
    });
    if (isCaughtUp) ears?.caughtUp();
  };

  list.listen({
    heard: (entry) => {
      const chosen = hasRules ? null : readRoomRules(entry);
      if (chosen !== null) open(chosen);
      else ears?.heard(progressOf(entry));
    },
    caughtUp: () => {
      isCaughtUp = true;
      if (!hasRules) list.append({ rules: rules() });
      ears?.caughtUp();
    },
  });

  return {
    tick: () => shared?.tick(),
    reloaded: () => shared?.reloaded(),
  };
};

export { createRoomProgress };
