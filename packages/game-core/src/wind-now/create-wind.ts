/* @layer bridge-wasm @kind logic */
import { createAngles } from './create-angles';
import { strengthOfHour } from './strength-of-hour';
import { turnOfHour } from './turn-of-hour';
import {
  DEGREES, DEGREES_A_MINUTE, LONGEST_MS, NO_WIND, PEAKS, PHASE_ROUND, PICTURES_A_SECOND, RUN_MORE, RUN_PX, SHARES, SHOWER_MORE, STRENGTH_MINUTES,
  STRONG_SECONDS, STRONGEST, WAVER_DEGREES, WEAK_SECONDS,
} from './wind-now.constants';
import type { Pair, Wind, WindClock, WindState } from './wind-now.type';

const eased = (value: number): number => {
  const share = Math.min(1, Math.max(0, value));
  return share * share * (3 - 2 * share);
};

const peakOf = (strength: number): number => {
  const low = Math.min(PEAKS.length - 2, Math.floor(strength)), from = PEAKS[low] ?? 0, to = PEAKS[low + 1] ?? from;
  return from + (to - from) * (strength - low);
};

const moved = (from: Pair, to: Pair, way: Pair): number => (to[0] - from[0]) * way[0] + (to[1] - from[1]) * way[1];

const createWind = (seed: number): Wind => {
  const angleAt = createAngles(seed);
  let state: WindState = NO_WIND;

  const wanted = ({ hours, time, shower }: WindClock): Pick<WindState, 'strength' | 'angle'> => {
    const hour = Math.max(1, Math.floor(hours)), minutes = (hours - Math.floor(hours)) * 60, turn = turnOfHour(seed, hour);
    const before = strengthOfHour(seed, hour - 1), after = strengthOfHour(seed, hour);
    const waver = WAVER_DEGREES * (0.7 * Math.sin(time / 7300 + seed) + 0.3 * Math.sin(time / 2900 + seed * 2));
    return {
      strength: Math.min(STRONGEST, before + (after - before) * eased(minutes / STRENGTH_MINUTES) + SHOWER_MORE * shower),
      angle: angleAt(hour) - turn * (1 - eased(minutes / Math.max(1, Math.abs(turn) / DEGREES_A_MINUTE))) + waver,
    };
  };

  return {
    now: () => state,
    next: (clock) => {
      const { strength, angle } = wanted(clock), { middle, time } = clock, isFirst = state.time < 0;
      const way = [Math.cos(angle * DEGREES), Math.sin(angle * DEGREES)] as const, passed = isFirst ? 0 : Math.min(LONGEST_MS, Math.max(0, time - state.time)) / 1000;
      const seconds = WEAK_SECONDS + (STRONG_SECONDS - WEAK_SECONDS) * Math.min(1, Math.max(0, strength - 1) / 8);
      const step = passed / seconds - (isFirst ? 0 : moved(state.middle, middle, way) / state.length), [main, second, third] = state.phases;
      state = {
        strength, angle, way, middle, time, peak: peakOf(strength), length: seconds * PICTURES_A_SECOND * (RUN_PX + strength * RUN_MORE) * 0.5,
        phases: [(main + step) % PHASE_ROUND, (second + step * SHARES.second) % PHASE_ROUND, (third + step * SHARES.third) % PHASE_ROUND],
      };
      return state;
    },
  };
};

export { createWind };
