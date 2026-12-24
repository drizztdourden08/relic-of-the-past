/* @layer shared-game @kind types */
import type { CapacityFamilyId } from '@rotp/game-data';

interface CapacityStep {
  family: CapacityFamilyId;
  fromRung: number;
  toRung: number;
  maxRung: number;
}

export type { CapacityStep };
