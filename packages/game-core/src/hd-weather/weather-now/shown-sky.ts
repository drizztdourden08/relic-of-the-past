/* @layer bridge-wasm @kind logic */
import type { ShowerPlace, ShowerState } from '../showers';

const shownSky = (place: ShowerPlace, dark: number, shower: ShowerState): { rain: number; gloom: number; wet: number; pools: number } => {
  const share = place === 'open' ? 1 : 0;
  return {
    rain: Math.max(dark, shower.rain * share), gloom: shower.gloom * share, wet: shower.wet * share, pools: Math.max(dark, shower.pools * share),
  };
};

export { shownSky };
