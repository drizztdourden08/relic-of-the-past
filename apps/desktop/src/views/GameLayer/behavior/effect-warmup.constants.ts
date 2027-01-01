/* @layer renderer-components @kind constants */
import {
  createGroundRenderer, createHoleRenderer, createLitCoverRenderer, createSeasonRenderer, createShadowRenderer, createSnowRenderer, createWaterRenderer, createWeatherRenderer,
} from '@rotp/game-core';
import type { Disposable, EffectName } from './useCanvasOverlayLoop.type';

const EFFECT_MAKERS: Readonly<Record<EffectName, (canvas: HTMLCanvasElement) => Disposable | null>> = {
  holes: createHoleRenderer,
  cover: createLitCoverRenderer,
  ground: createGroundRenderer,
  seasons: createSeasonRenderer,
  snow: createSnowRenderer,
  light: createShadowRenderer,
  water: createWaterRenderer,
  weather: createWeatherRenderer,
};

const WARM_AFTER_MS = 1500;

const WARM_STEP_MS = 30;

export { EFFECT_MAKERS, WARM_AFTER_MS, WARM_STEP_MS };
