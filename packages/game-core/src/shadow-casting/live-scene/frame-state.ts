/* @layer bridge-wasm @kind logic */
import { isLayerHidden } from '../../hd-weather/core-weather';
import type { CoreLightFrame } from '../core-frame';
import type { FrameClock, FrameWeather } from '../renderer';
import { NOON } from './live-scene.constants';

const frameState = ({ area, isRaining, isMisty }: CoreLightFrame): { weather: FrameWeather; clock: FrameClock } => ({
  weather: { area, isRaining, isMisty, isUndimmed: isLayerHidden() }, clock: NOON,
});

export { frameState };
