/* @layer renderer-components @kind logic */
import type { GameSettings } from '@rotp/features';
import type { WantedEffects } from './effects-wanted.type';

type EffectSettings = Pick<GameSettings, 'vanillaSafe' | 'postProcessingShadows' | 'hdWater' | 'hdWeather'>;

const effectsWanted = ({ vanillaSafe, postProcessingShadows, hdWater, hdWeather }: EffectSettings): WantedEffects => ({
  hasLight: postProcessingShadows && !vanillaSafe,
  hasWater: hdWater && !vanillaSafe,
  hasWeather: hdWeather && !vanillaSafe,
});

export { effectsWanted };
