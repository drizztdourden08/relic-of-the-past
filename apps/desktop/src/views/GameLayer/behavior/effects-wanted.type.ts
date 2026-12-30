/* @layer renderer-components @kind types */
import type { GameSettings } from '@rotp/features';

type EffectSettings = Pick<GameSettings, 'vanillaSafe' | 'postProcessingShadows' | 'hdGround' | 'hdStone' | 'hdWater' | 'hdWeather'>;

interface WantedEffects {
  hasLight: boolean;
  hasGround: boolean;
  hasWater: boolean;
  hasWeather: boolean;
}

export type { EffectSettings, WantedEffects };
