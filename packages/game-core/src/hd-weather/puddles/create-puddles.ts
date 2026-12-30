/* @layer bridge-wasm @kind logic */
import { rainGround } from '../rain-ground';
import type { WeatherState } from '../weather-now';
import { woods } from '../woods';
import { NO_PUDDLES } from './puddles.constants';
import { puddlesInSteps } from './puddles-in-steps';
import type { PuddleInputs, PuddlesNow } from './puddles.type';

const createPuddles = (): { of: (state: WeatherState) => PuddleInputs } => {
  const now: PuddlesNow = { standing: null, area: -1, time: -1, next: null, found: NO_PUDDLES };
  return {
    of: ({ area, pools, time }) => {
      if (pools <= 0) return NO_PUDDLES;
      if (time === now.time) return now.found;
      if (now.area !== area) Object.assign(now, { area, found: NO_PUDDLES });
      now.time = time;
      const standing = woods.standing(area, time);
      if (standing && now.standing !== standing) Object.assign(now, { standing, next: puddlesInSteps({ standing, ground: rainGround.at(area, time) }) });
      const found = now.next?.() ?? null;
      if (found) Object.assign(now, { found, next: null });
      return now.found;
    },
  };
};

export { createPuddles };
