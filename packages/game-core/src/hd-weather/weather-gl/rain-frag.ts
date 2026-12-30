/* @layer bridge-wasm @kind logic */
import { LIT_LINEAR, LIT_ROOTED } from './lit-at';
import { RAIN_FALL } from './rain-fall';
import { RAIN_MAIN } from './rain-main';
import { ROOF_DROPS } from './roof-drops';
import { SPLASH } from './splash';
import { WEATHER_HEAD } from './weather-head';
import { WET_POOLS } from './wet-pools';

const rainFrag = (isWithLight: boolean): string => [
  WEATHER_HEAD, isWithLight ? LIT_LINEAR : LIT_ROOTED, 'uniform float u_share;', 'uniform float u_eaves;', `const bool HAS_HEIGHTS = ${String(isWithLight)};`,
  WET_POOLS, RAIN_FALL, SPLASH,
  isWithLight ? ROOF_DROPS : '', `float eaveDrops(vec2 frame) { return ${isWithLight ? 'roofDrops(frame)' : '0.0'}; }`, RAIN_MAIN,
].join('\n');

export { rainFrag };
