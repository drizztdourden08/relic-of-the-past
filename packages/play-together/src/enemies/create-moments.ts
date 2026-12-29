/* @layer shared-together @kind logic */
import { HISTORY } from './enemies.constants';
import type { Moment } from './enemies.type';

const createMoments = () => {
  const known = new Map<number, Moment>();
  let last: Uint8Array | null = null;
  let lastFrame = -1;

  return {
    keep: (frame: number, moment: Moment): boolean => {
      if (known.has(frame)) return false;
      known.set(frame, moment);
      if (frame > lastFrame) {
        lastFrame = frame;
        last = moment.player;
      }
      known.delete(frame - HISTORY);
      return true;
    },
    find: (frame: number): Moment | undefined => known.get(frame),
    playerAt: (frame: number): Uint8Array | null => known.get(frame)?.player ?? last,
    lastFrame: (): number => lastFrame,
    forget: (): void => {
      known.clear();
      last = null;
      lastFrame = -1;
    },
  };
};

export { createMoments };
