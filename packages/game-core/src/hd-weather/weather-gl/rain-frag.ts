/* @layer bridge-wasm @kind logic */
import { GROUND_KIND } from './ground-kind';
import { LIT_LINEAR, LIT_ROOTED } from './lit-at';
import { RAIN_FALL } from './rain-fall';
import { RAIN_LANDING } from './rain-landing';
import { RAIN_MAIN } from './rain-main';
import { ROOF_DROPS, WITHOUT_HEIGHTS } from './roof-drops';
import { SPLASH } from './splash';
import { WEATHER_HEAD } from './weather-head';
import { WET_POOLS } from './wet-pools';

const rainFrag = (isWithLight: boolean): string => [
  WEATHER_HEAD, isWithLight ? LIT_LINEAR : LIT_ROOTED, 'uniform float u_share;', 'uniform float u_eaves;', WET_POOLS, GROUND_KIND,
  isWithLight ? ROOF_DROPS : WITHOUT_HEIGHTS, RAIN_LANDING, RAIN_FALL, SPLASH, RAIN_MAIN,
].join('\n');

export { rainFrag };
