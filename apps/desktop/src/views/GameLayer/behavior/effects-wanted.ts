/* @layer renderer-components @kind logic */
import { NO_EFFECTS } from './effects-wanted.constants';
import type { EffectSettings, WantedEffects } from './effects-wanted.type';

const effectsWanted = ({ vanillaSafe, postProcessingShadows: hasLight, hdGround: hasGround, seasons, hdWater: hasWater, hdWeather: hasWeather, fluidWorld, fluidStairs }: EffectSettings): WantedEffects => {
  const hasSeasons = seasons !== 'off';
  return vanillaSafe ? NO_EFFECTS : { hasLight, hasGround, hasSeasons, hasWater, hasWeather, hasHoles: fluidWorld && fluidStairs, hasCover: fluidWorld && (hasLight || hasGround || hasSeasons) };
};

export { effectsWanted };
