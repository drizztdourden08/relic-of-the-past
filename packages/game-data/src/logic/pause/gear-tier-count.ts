/* @layer shared-game @kind logic */
import type { HeldLadderKind } from './pause.type';
import { TIER_RECORDS } from './gear-tiers.constants';

const gearTierCount = (kind: HeldLadderKind): number => TIER_RECORDS[kind].length;

export { gearTierCount };
