/* @layer bridge-wasm @kind logic */
import type { ShowerPlace, ShowerState } from '../showers';
import type { WeatherState } from './weather-now.type';

const shownSky = (place: ShowerPlace, dark: number, shower: ShowerState, isSoaked: boolean): Pick<WeatherState, 'rain' | 'gloom' | 'wet' | 'pools' | 'soaks'> => {
  const share = place === 'open' ? 1 : 0, soaks = isSoaked ? 1 : 0;
  return {
    soaks, rain: Math.max(dark, shower.rain * share), gloom: shower.gloom * share, wet: shower.wet * share * soaks, pools: Math.max(dark, shower.pools * share) * soaks,
  };
};

export { shownSky };
