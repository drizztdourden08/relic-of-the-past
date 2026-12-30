/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import type { FrameClock, FrameWeather } from '../renderer';
import { NOON } from './live-scene.constants';

const frameState = ({ area, isRaining, isMisty }: CoreLightFrame): { weather: FrameWeather; clock: FrameClock } => ({
  weather: { area, isRaining, isMisty, isUndimmed: false }, clock: NOON,
});

export { frameState };
