/* @layer renderer-components @kind logic */
import type { EffectSettings, WantedEffects } from './effects-wanted.type';

const effectsWanted = ({ vanillaSafe, postProcessingShadows, hdGround, hdWater, hdWeather }: EffectSettings): WantedEffects => ({
  hasLight: postProcessingShadows && !vanillaSafe,
  hasGround: hdGround && !vanillaSafe,
  hasWater: hdWater && !vanillaSafe,
  hasWeather: hdWeather && !vanillaSafe,
});

export { effectsWanted };
