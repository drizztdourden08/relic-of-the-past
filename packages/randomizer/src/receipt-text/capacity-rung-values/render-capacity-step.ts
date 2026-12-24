/* @layer shared-game @kind logic */
import { ENGLISH_VOICE } from '../receipt-voice';
import { capacityStepLine } from './capacity-step-line';
import type { CapacityFamilyId } from '@rotp/game-data';
import type { ReceiptLine } from '@rotp/game-core';

const renderCapacityStep = (
  family: CapacityFamilyId, fromRung: number, toRung: number, maxRung: number,
): ReceiptLine => capacityStepLine({ family, fromRung, toRung, maxRung }, ENGLISH_VOICE);

export { renderCapacityStep };
