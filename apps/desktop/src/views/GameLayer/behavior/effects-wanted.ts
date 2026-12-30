/* @layer renderer-components @kind logic */
import type { EffectSettings, WantedEffects } from './effects-wanted.type';

const effectsWanted = ({ vanillaSafe, postProcessingShadows, hdWater, hdWeather }: EffectSettings): WantedEffects => ({
  hasLight: postProcessingShadows && !vanillaSafe,
  hasWater: hdWater && !vanillaSafe,
  hasWeather: hdWeather && !vanillaSafe,
});

export { effectsWanted };
