/* @layer bridge-wasm @kind logic */
import { CUT_CONTENT_KEYS } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { effectiveFeatureIds } from '../live-settings-gate';
import { WALK_SPEED_SHIFT, walkSpeedMode } from '../walk-speed';
import { CUT_CONTENT_FLAGS } from './cut-content-flags.constants';
import { FEATURE_FLAGS_4 } from './live-settings-flags.constants';

const buildFeatureWord4 = (s: GameSettings): number => {
  const effective = effectiveFeatureIds(s);
  let flags = 0;
  if (effective.has('wallmastersStayDefeated')) flags |= FEATURE_FLAGS_4.wallmastersStayDefeated;
  if (effective.has('clearOldRoomEnemies')) flags |= FEATURE_FLAGS_4.clearOldRoomEnemies;
  if (effective.has('statuesAnyWay')) flags |= FEATURE_FLAGS_4.statuesAnyWay;
  if (effective.has('walkSpeed')) flags |= walkSpeedMode(s.walkSpeed) << WALK_SPEED_SHIFT;
  if (effective.has('spriteReplacement')) flags |= FEATURE_FLAGS_4.spriteReplacement;
  for (const key of CUT_CONTENT_KEYS) if (effective.has(key)) flags |= CUT_CONTENT_FLAGS[key];
  return flags;
};

export { buildFeatureWord4 };
