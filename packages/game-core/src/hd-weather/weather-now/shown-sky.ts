/* @layer bridge-wasm @kind logic */
import type { ShowerPlace, ShowerState } from '../showers';
import type { WeatherState } from './weather-now.type';

interface SkyWish {
  dark: number;
  isSoaked: boolean;
  cold: number;
}

const shownSky = (place: ShowerPlace, shower: ShowerState, { dark, isSoaked, cold }: SkyWish): Pick<WeatherState, 'rain' | 'snow' | 'gloom' | 'wet' | 'pools' | 'soaks'> => {
  const open = place === 'open' ? 1 : 0, share = open * (1 - cold), soaks = isSoaked ? 1 : 0;
  return {
    soaks, rain: Math.max(dark, shower.rain * share), snow: shower.rain * open * cold, gloom: shower.gloom * open, wet: shower.wet * share * soaks, pools: Math.max(dark, shower.pools * share) * soaks,
  };
};

export { shownSky };
