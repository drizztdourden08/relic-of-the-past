/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { buildFeatureWords } from '../live-settings-feature-words';
import { FEATURES2_FLAGS } from '../live-settings-feature-words.constants';
import { wearOwnedGear } from './wear-owned-gear';

const hostMenuOpen = (settings: GameSettings): boolean =>
  (buildFeatureWords(settings).features2 & FEATURES2_FLAGS.hostMenu) !== 0;

const keepOwnedGear = (before: GameSettings | null, next: GameSettings): void => {
  if (!before || !hostMenuOpen(before) || hostMenuOpen(next)) return;
  wearOwnedGear();
};

export { keepOwnedGear };
