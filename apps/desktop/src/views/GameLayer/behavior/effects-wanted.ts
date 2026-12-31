/* @layer renderer-components @kind logic */
import type { EffectSettings, WantedEffects } from './effects-wanted.type';

const effectsWanted = ({ vanillaSafe, postProcessingShadows, hdGround, seasons, hdWater, hdWeather, fluidWorld, fluidStairs }: EffectSettings): WantedEffects => ({
  hasLight: postProcessingShadows && !vanillaSafe,
  hasGround: hdGround && !vanillaSafe,
  hasSeasons: seasons !== 'off' && !vanillaSafe,
  hasWater: hdWater && !vanillaSafe,
  hasHoles: fluidWorld && fluidStairs && !vanillaSafe,
  hasWeather: hdWeather && !vanillaSafe,
  hasCover: fluidWorld && !vanillaSafe && (postProcessingShadows || hdGround || seasons !== 'off'),
});

export { effectsWanted };
