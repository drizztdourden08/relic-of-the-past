/* @layer bridge-wasm @kind logic */
import type { ClockSetting } from '../../shadow-casting-types';
import { FIRST_HOUR, HOURS, LONGEST_CLOCK_STEP_MS, MINUTE_MS } from './day-cycle.constants';

const createClock = (): { tick: (setting: ClockSetting, isPlaying: boolean, time: number) => number } => {
  let hour = FIRST_HOUR, lastTime = 0;
  return {
    tick: (setting, isPlaying, time) => {
      const step = Math.min(LONGEST_CLOCK_STEP_MS, Math.max(0, time - lastTime));
      lastTime = time;
      if (setting.mode === 'fixed') return setting.hour;
      if (isPlaying) hour = (hour + step * HOURS / (Math.max(1, setting.dayMinutes) * MINUTE_MS)) % HOURS;
      return hour;
    },
  };
};

export { createClock };
