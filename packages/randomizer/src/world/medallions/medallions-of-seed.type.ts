/* @layer shared-game @kind types */
import type { MedallionId } from '../item-groups';

interface MedallionDraw {
  place: string;
  from: readonly MedallionId[];
}

export type { MedallionDraw };
