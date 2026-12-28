/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { hostDrawnHud } from '@rotp/features';
import { FEATURE_FLAGS } from './live-settings-flags.constants';

const itemSwitchBits = (s: GameSettings): number => {
  if (s.vanillaSafe || hostDrawnHud(s.hudStyle) || !s.itemSwitchLR) return 0;
  return FEATURE_FLAGS.switchLR | (s.itemSwitchLRLimit ? FEATURE_FLAGS.switchLRLimit : 0);
};

export { itemSwitchBits };
