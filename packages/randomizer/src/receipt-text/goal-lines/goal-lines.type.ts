/* @layer shared-game @kind types */
import type { GoalCondition } from '../../world/goal/goal.type';
import type { Speech } from '../spoken-line';

interface GoalPhrases {
  all: Speech;
  some: Speech;
  handIn: Speech;
  atSage: Speech;
  names: Readonly<Record<GoalCondition, string>>;
}

export type { GoalPhrases };
