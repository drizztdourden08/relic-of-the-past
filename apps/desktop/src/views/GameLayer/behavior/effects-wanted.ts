/* @layer renderer-components @kind logic */
import type { EffectSettings, WantedEffects } from './effects-wanted.type';

const effectsWanted = ({ vanillaSafe, postProcessingShadows, hdGround, hdStone, hdWalls, seasons, hdWater, hdWeather, fluidWorld, fluidStairs }: EffectSettings): WantedEffects => ({
  hasLight: postProcessingShadows && !vanillaSafe,
  hasGround: (hdGround || hdStone || hdWalls) && !vanillaSafe,
  hasSeasons: seasons !== 'off' && !vanillaSafe,
  hasWater: hdWater && !vanillaSafe,
  hasHoles: fluidWorld && fluidStairs && !vanillaSafe,
  hasWeather: hdWeather && !vanillaSafe,
});

export { effectsWanted };
