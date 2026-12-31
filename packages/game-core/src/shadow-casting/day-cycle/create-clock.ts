/* @layer bridge-wasm @kind logic */
import { gameTime } from '../../game-time';
import type { ClockSetting } from '../../shadow-casting-types';
import { HOURS } from './day-cycle.constants';

const createClock = (): { tick: (setting: ClockSetting, isPlaying: boolean, time: number) => number } => ({
  tick: ({ mode, hour, dayMinutes }, isPlaying, time) => {
    const hours = gameTime.tick({ time, dayMinutes, isPlaying });
    return mode === 'fixed' ? hour : hours % HOURS;
  },
});

export { createClock };
