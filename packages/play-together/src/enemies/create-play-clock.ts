/* @layer shared-together @kind logic */
import { CLOCK_SLACK, LATE_SAMPLES, TUNE_EVERY } from './enemies.constants';

const createPlayClock = () => {
  let lateness: number[] = [];
  let shown = -1;

  return {
    heard: (local: number, theirs: number): void => { lateness = [...lateness, local - theirs].slice(-LATE_SAMPLES); },
    at: (local: number): number => {
      const wanted = local - Math.max(...lateness) - 1;
      const next = shown + 1;
      const isBehind = wanted - next > CLOCK_SLACK && local % TUNE_EVERY === 0;
      if (shown < 0 || Math.abs(wanted - next) > LATE_SAMPLES) shown = wanted;
      else shown = next + (next > wanted ? -1 : Number(isBehind));
      return shown;
    },
  };
};

export { createPlayClock };
