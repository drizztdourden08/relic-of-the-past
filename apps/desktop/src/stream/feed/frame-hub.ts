/* @layer renderer-app @kind logic */
import type { FrameShot } from '../stream.type';

const held = { last: null as FrameShot | null, fresh: true, listeners: new Set<() => void>() };

const frameHub = {
  last: (): FrameShot | null => held.last,
  restart: (): void => {
    held.fresh = true;
  },
  clear: (): void => {
    held.last = null;
    held.fresh = true;
    held.listeners.forEach((listener) => listener());
  },
  take: (shot: FrameShot): void => {
    if (!held.fresh && held.last && shot.sequence <= held.last.sequence) return;
    held.fresh = false;
    held.last = shot;
    held.listeners.forEach((listener) => listener());
  },
  listen: (listener: () => void): (() => void) => {
    held.listeners.add(listener);
    return () => {
      held.listeners.delete(listener);
    };
  },
};

export { frameHub };
