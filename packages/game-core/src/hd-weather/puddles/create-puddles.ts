/* @layer bridge-wasm @kind logic */
import { rainGround } from '../rain-ground';
import type { WeatherState } from '../weather-now';
import { woods } from '../woods';
import type { Standing } from '../woods/woods.type';
import { NO_PUDDLES } from './puddles.constants';
import { puddlesOf } from './puddles-of';
import type { PuddleInputs } from './puddles.type';

const createPuddles = (): { of: (state: WeatherState) => PuddleInputs } => {
  const now: { standing: Standing | null; found: PuddleInputs } = { standing: null, found: NO_PUDDLES };
  return {
    of: ({ area, rain, time }) => {
      const standing = rain > 0 ? woods.standing(area, time) : null;
      if (!standing) return NO_PUDDLES;
      if (now.standing !== standing) Object.assign(now, { standing, found: puddlesOf({ standing, ground: rainGround.at(area, time) }) });
      return now.found;
    },
  };
};

export { createPuddles };
