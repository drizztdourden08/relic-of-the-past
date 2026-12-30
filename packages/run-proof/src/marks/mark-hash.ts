/* @layer shared-run @kind logic */
import { packProof } from '../log/pack-proof';
import type { ProofLog } from '../log/proof-log.type';
import { MARK_HASH_LENGTH } from './marks.constants';
import { logUpTo } from './log-up-to';
import type { ProofMark } from './proof-mark.type';

const markHash = async (log: ProofLog, place: Pick<ProofMark, 'part' | 'tick'>): Promise<string | null> => {
  const cut = logUpTo(log, place);
  if (cut === null) return null;
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', packProof(cut).slice()));
  return [...digest].map((value) => value.toString(16).padStart(2, '0')).join('').slice(0, MARK_HASH_LENGTH);
};

export { markHash };
