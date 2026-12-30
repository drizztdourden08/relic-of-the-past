/* @layer bridge-wasm @kind logic */
import { LIT_LINEAR, LIT_ROOTED } from './lit-at';
import { MIST_MAIN } from './mist-main';
import { WEATHER_HEAD } from './weather-head';

const mistFrag = (isWithLight: boolean): string => [WEATHER_HEAD, isWithLight ? LIT_LINEAR : LIT_ROOTED, MIST_MAIN].join('');

export { mistFrag };
