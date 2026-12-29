/* @layer shared-game @kind types */
import type { MedallionId } from '../item-groups';

type MedallionAsked = MedallionId | 'open';

interface MedallionPair {
  mire: MedallionAsked;
  turtleRock: MedallionAsked;
}

export type { MedallionAsked, MedallionPair };
