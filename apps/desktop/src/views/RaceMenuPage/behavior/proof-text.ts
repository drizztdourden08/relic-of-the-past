/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RunProof } from '@rotp/run-record';
import { UNSORTED_REASON } from './proof-text.constants';

const proofText = ({ state, frame, reason, slowPercent }: RunProof, t: I18n['t']): string => {
  const call = UNSORTED_REASON.exec(reason ?? '')?.[1];
  if (state === 'unchecked' && call !== undefined) return t('race:proof.uncertain', { call });
  return t(`race:proof.${state}`, { frame: frame ?? 0, percent: slowPercent });
};

export { proofText };
