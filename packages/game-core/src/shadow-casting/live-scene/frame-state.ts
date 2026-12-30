/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../core-frame';
import { nightShare } from '../day-cycle';
import type { FrameClock, FrameWeather } from '../renderer';

const frameState = ({ area, isRaining, isMisty }: CoreLightFrame, hour: number): { weather: FrameWeather; clock: FrameClock } => ({
  weather: { area, isRaining, isMisty, isUndimmed: false }, clock: { hour, night: nightShare(hour) },
});

export { frameState };
