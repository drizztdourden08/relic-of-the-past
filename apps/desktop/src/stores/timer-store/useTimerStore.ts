/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { startedRun } from './started-run';
import { stoppedRun } from './stopped-run';
import { TIMER_AT_ZERO } from './timer-store.constants';
import type { TimerStore } from './timer-store.type';

const useTimerStore = create<TimerStore>()((set) => ({
  ...TIMER_AT_ZERO,
  start: () => set((run) => startedRun(run, performance.now())),
  stop: () => set((run) => stoppedRun(run, performance.now())),
  reset: () => set(TIMER_AT_ZERO),
}));

export { useTimerStore };
