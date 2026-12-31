/* @layer bridge-wasm @kind logic */
import { DAY_HOURS, FIRST_HOURS, LONGEST_STEP_MS, MINUTE_MS, UNITS_AN_HOUR, WRITE_EVERY_UNITS } from './game-time.constants';
import type { GameTime, TimeKeeper } from './game-time.type';

const createGameTime = ({ read, write, isWaiting, seed }: TimeKeeper): GameTime => {
  const now = { hours: FIRST_HOURS, kept: -1, time: -1 };

  const takeOver = (): void => {
    const units = read();
    if (units === null || units === now.kept) return;
    now.kept = units;
    now.hours = FIRST_HOURS + units / UNITS_AN_HOUR;
  };

  const keep = (): void => {
    const units = Math.floor((now.hours - FIRST_HOURS) * UNITS_AN_HOUR);
    if (units < now.kept + WRITE_EVERY_UNITS) return;
    now.kept = units;
    write(units);
  };

  const wait = (): number => {
    if ((read() ?? 0) !== 0) write(0);
    now.kept = 0;
    now.hours = FIRST_HOURS;
    return now.hours;
  };

  return {
    seed,
    hours: () => now.hours,
    tick: ({ time, dayMinutes, isPlaying }) => {
      if (time === now.time) return now.hours;
      const passed = now.time < 0 ? 0 : Math.min(LONGEST_STEP_MS, Math.max(0, time - now.time));
      now.time = time;
      if (!isPlaying) return now.hours;
      if (isWaiting()) return wait();
      takeOver();
      now.hours += passed * DAY_HOURS / (Math.max(1, dayMinutes) * MINUTE_MS);
      keep();
      return now.hours;
    },
  };
};

export { createGameTime };
