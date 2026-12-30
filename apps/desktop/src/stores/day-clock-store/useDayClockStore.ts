/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { STEPS_AN_HOUR } from './day-clock-store.constants';
import type { DayClockState } from './day-clock-store.type';

const useDayClockStore = create<DayClockState>()((set, get) => ({
  hour: null,
  note: (hour) => {
    const step = hour === null ? null : Math.floor(hour * STEPS_AN_HOUR) / STEPS_AN_HOUR;
    if (step !== get().hour) set({ hour: step });
  },
}));

export { useDayClockStore };
