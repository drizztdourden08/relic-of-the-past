/* @layer bridge-wasm @kind logic */
import { isLayerHidden } from '../../hd-weather/core-weather';
import type { CoreLightFrame } from '../core-frame';
import { nightShare } from '../day-cycle';
import type { LightFrame } from '../renderer';
import { isIris } from './is-iris';

const frameState = (core: CoreLightFrame, hour: number): Required<Pick<LightFrame, 'weather' | 'clock' | 'dim'>> => ({
  weather: { area: core.area, isRaining: core.isRaining, isMisty: core.isMisty, isUndimmed: isLayerHidden() }, clock: { hour, night: nightShare(hour) },
  dim: { isIris: isIris(core), bright: core.brightness },
});

export { frameState };
