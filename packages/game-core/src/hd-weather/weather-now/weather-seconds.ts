/* @layer bridge-wasm @kind logic */
import { TIME_ROUND_MS } from './weather-now.constants';

const weatherSeconds = (time: number): number => (time % TIME_ROUND_MS) / 1000;

export { weatherSeconds };
