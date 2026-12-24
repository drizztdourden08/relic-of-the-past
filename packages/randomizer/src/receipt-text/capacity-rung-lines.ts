/* @layer shared-game @kind logic */
import { FAMILIES } from '../world/capacity/capacity-family';
import { maxTierOf, planOf, startTierOf } from '../world/capacity/family-plan';
import { capacityStepLine } from './capacity-rung-values';
import { ENGLISH_VOICE } from './receipt-voice';
import type { CapacityProfile } from '../world/capacity/capacity-profile.type';
import type { CapacityRungLines } from './capacity-lines.type';
import type { ReceiptVoice } from './receipt-voice';

const capacityRungLinesOf = (profile: CapacityProfile, voice: ReceiptVoice = ENGLISH_VOICE): CapacityRungLines[] =>
  FAMILIES.flatMap((capacityFamily) => {
    const setting = profile[capacityFamily.id];
    if (setting.mode !== 'custom') return [];
    const { jumps } = planOf(capacityFamily, setting);
    const maxRung = maxTierOf(capacityFamily, setting);
    let rung = startTierOf(capacityFamily, setting);
    const lines = jumps.map((jump) => {
      const fromRung = rung;
      rung += jump;
      return capacityStepLine({ family: capacityFamily.id, fromRung, toRung: rung, maxRung }, voice);
    });
    return [{ family: capacityFamily.id, lines }];
  });

export { capacityRungLinesOf };
