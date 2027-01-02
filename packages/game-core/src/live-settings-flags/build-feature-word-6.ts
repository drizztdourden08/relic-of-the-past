/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { effectiveFeatureIds } from '../live-settings-gate';
import { FEATURE_FLAGS_6 } from './feature-word-6.constants';

const buildFeatureWord6 = (s: GameSettings): number => (effectiveFeatureIds(s).has('statuesAnyWay') ? FEATURE_FLAGS_6.statuesAnyWay : 0);

export { buildFeatureWord6 };
