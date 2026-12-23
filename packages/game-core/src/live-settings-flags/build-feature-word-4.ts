/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { effectiveFeatureIds } from '../live-settings-gate';
import { FEATURE_FLAGS_4 } from './live-settings-flags.constants';

const buildFeatureWord4 = (s: GameSettings): number => {
  const effective = effectiveFeatureIds(s);
  let flags = 0;
  if (effective.has('wallmastersStayDefeated')) flags |= FEATURE_FLAGS_4.wallmastersStayDefeated;
  return flags;
};

export { buildFeatureWord4 };
