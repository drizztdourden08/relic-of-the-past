/* @layer bridge-wasm @kind logic */
import type { ReceiptLine } from '@rotp/game-core';
import { goalHandInLine, goalToldLine } from '../../receipt-text/goal-lines';
import { ENGLISH_VOICE } from '../../receipt-text/receipt-voice';
import type { Placement } from '../../world/fill/placement.type';
import type { PlanHintLine } from '../hint-messages.type';
import type { ReceiptTextSources } from '../receipt-plan-messages.type';
import { GOAL_HAND_IN_LINE, ZELDA_AT_SANCTUARY } from './goal-messages.constants';

const appendGoalLines = ({ goal }: Placement, lines: ReceiptLine[], { voice = ENGLISH_VOICE }: ReceiptTextSources): PlanHintLine[] => {
  if (goal === undefined) return [];
  const told = lines.push(goalToldLine(goal, voice)) - 1;
  const handIn = goal.end === 'sage' ? [{ vanillaId: GOAL_HAND_IN_LINE, index: lines.push(goalHandInLine(voice)) - 1 }] : [];
  return [...ZELDA_AT_SANCTUARY.map((vanillaId) => ({ vanillaId, index: told })), ...handIn];
};

export { appendGoalLines };
