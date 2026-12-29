/* @layer electron-main @kind logic */
import { constants } from 'os';
import type { PriorityDeps, StreamPriority } from './priority.type';

const { PRIORITY_ABOVE_NORMAL: RAISED, PRIORITY_NORMAL: NORMAL } = constants.priority;

const createStreamPriority = ({ supported, processIds, read, write, log }: PriorityDeps): StreamPriority => {
  const before = new Map<number, number>();
  const state = { allowed: true, openPages: 0, refused: false };

  const raiseOne = (pid: number): void => {
    const now = read(pid);
    if (now <= RAISED) return;
    write(pid, RAISED);
    if (!before.has(pid)) before.set(pid, now);
  };

  const attempt = (change: () => void): boolean => {
    try {
      change();
      return true;
    } catch {
      return false;
    }
  };

  const raise = (): void => {
    if (state.refused) return;
    if (!attempt(() => raiseOne(process.pid))) {
      state.refused = true;
      log('[stream views] the system does not allow a higher priority', 'warn');
      return;
    }
    processIds().forEach((pid) => attempt(() => raiseOne(pid)));
  };

  const restore = (): void => {
    before.forEach((priority, pid) => attempt(() => write(pid, Math.min(priority, NORMAL))));
    before.clear();
    state.refused = false;
  };

  const apply = (): void => {
    if (!supported) return;
    const wasRaised = before.size > 0;
    if (state.allowed && state.openPages > 0) raise();
    else restore();
    if (wasRaised !== before.size > 0) log(`[stream views] priority ${wasRaised ? 'back to normal' : 'raised'}`);
  };

  return {
    allow: (allowed) => { state.allowed = allowed; apply(); },
    watch: (openPages) => { state.openPages = openPages; apply(); },
  };
};

export { createStreamPriority };
