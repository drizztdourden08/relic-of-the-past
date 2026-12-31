/* @layer bridge-wasm @kind logic */
import { isLayerHidden } from '../../hd-weather/core-weather';
import type { CoreLightFrame } from '../core-frame';
import { nightShare } from '../day-cycle';
import type { LightFrame } from '../renderer';
import { IRIS_MODULES } from './live-scene.constants';

const frameState = ({ area, isRaining, isMisty, mainModule, brightness }: CoreLightFrame, hour: number): Required<Pick<LightFrame, 'weather' | 'clock' | 'dim'>> => ({
  weather: { area, isRaining, isMisty, isUndimmed: isLayerHidden() }, clock: { hour, night: nightShare(hour) },
  dim: { isIris: IRIS_MODULES.has(mainModule), bright: brightness },
});

export { frameState };
