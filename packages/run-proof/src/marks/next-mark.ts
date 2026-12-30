/* @layer shared-run @kind logic */
import { CHECK_WORDS, TICKS_PER_CHECK } from '../core/replay-counters.constants';
import type { ProofLog } from '../log/proof-log.type';
import { markHash } from './mark-hash';
import type { ProofMark } from './proof-mark.type';

const nextMark = async (log: ProofLog): Promise<ProofMark | null> => {
  const part = log.parts.length - 1;
  const tick = ((log.parts[part]?.checks.length ?? 0) / CHECK_WORDS) * TICKS_PER_CHECK;
  const hash = tick === 0 ? null : await markHash(log, { part, tick });
  return hash === null ? null : { part, tick, hash };
};

export { nextMark };
