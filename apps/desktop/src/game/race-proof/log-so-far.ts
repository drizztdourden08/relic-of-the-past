/* @layer renderer-lib @kind logic */
import type { ProofLog } from '@rotp/run-proof';
import { freeBits } from './free-bits';
import { liveProof } from './live-proof';

const logSoFar = (): ProofLog | null => {
  const { current } = liveProof;
  return current === null ? null : { ...current.log, parts: [...current.log.parts, { ...current.recorder.read(), free: freeBits() }] };
};

export { logSoFar };
