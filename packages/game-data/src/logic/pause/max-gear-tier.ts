/* @layer shared-game @kind logic */
import type { HeldLadderKind } from './pause.type';
import { gearTierCount } from './gear-tier-count';

const maxGearTier = (kind: HeldLadderKind): number => gearTierCount(kind) - 1;

export { maxGearTier };
