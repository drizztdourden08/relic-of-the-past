/* @layer bridge-wasm @kind logic */
import type { CoreWeather } from '../core-weather';
import type { ShowerState } from '../showers';
import { flashOf, mountainFlash, NO_FLASH } from '../storm';
import type { Flash, StormClock } from '../storm';
import { showerFlash } from './shower-flash';
import { strongerFlash } from './stronger-flash';
import type { NextFrame } from './weather-now.type';

const flashNow = ({ area, hidden, place }: CoreWeather, storm: StormClock, shower: ShowerState, { cold, isGentle, parts }: NextFrame): Flash => {
  if (!parts.lightning) return NO_FLASH;
  const story = hidden.has('rain') ? flashOf(storm, isGentle) : mountainFlash(storm, area, isGentle);
  return strongerFlash(story, cold < 1 ? showerFlash(place, shower, isGentle) : NO_FLASH);
};

export { flashNow };
