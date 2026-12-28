/* @layer renderer-widgets @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PalaceGateState } from '@app/game';
import { PALACE_GATE_OFF } from '../RulesTab.constants';

const palaceGateReason = (state: PalaceGateState, inPlay: boolean): Message | undefined => {
  if (state === 'no-palace') return PALACE_GATE_OFF.noPalace;
  if (!inPlay) return PALACE_GATE_OFF.noFile;
  if (state === 'unavailable') return PALACE_GATE_OFF.unavailable;
  return undefined;
};

export { palaceGateReason };
