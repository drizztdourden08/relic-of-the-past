/* @layer shared-game @kind logic */
import { itemAt } from '../../checked-access';
import { familyById } from '../../world/capacity/capacity-family';
import { capitalizeMarked } from '../highlight-markup/capitalize-marked';
import { detailPage } from '../receipt-line.type/detail-page';
import { fillLines, fillText, pluralText } from '../receipt-voice';
import type { CapacityFamilyId } from '@rotp/game-data';
import type { ReceiptLine } from '@rotp/game-core';
import type { ReceiptVoice } from '../receipt-voice';
import type { CapacityStep } from './capacity-step.type';

const rungText = (family: CapacityFamilyId, rung: number, voice: ReceiptVoice): string =>
  (family === 'meter'
    ? itemAt(voice.texts.capacity.meterLevels, rung)
    : String(familyById(family).ladder[rung]));

const capacityStepLine = (step: CapacityStep, voice: ReceiptVoice): ReceiptLine => {
  const { family, fromRung, toRung, maxRung } = step;
  const { atCeiling, belowCeiling, climb, climbOnly, tiers } = voice.texts.capacity;
  const values = {
    climb: fillText(climb[family], {
      tiers: pluralText(tiers, toRung - fromRung, voice),
      from: capitalizeMarked(rungText(family, fromRung, voice)),
      to: rungText(family, toRung, voice),
    }),
    max: capitalizeMarked(rungText(family, maxRung, voice)),
  };
  return detailPage(fillLines([toRung >= maxRung ? atCeiling : belowCeiling, climbOnly], values, voice));
};

export { capacityStepLine };
