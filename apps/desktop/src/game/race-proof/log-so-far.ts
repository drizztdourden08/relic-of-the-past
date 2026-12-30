/* @layer renderer-lib @kind logic */
import type { ProofLog } from '@rotp/run-proof';
import { liveProof } from './live-proof';

const logSoFar = (): ProofLog | null => {
  const { current } = liveProof;
  return current === null ? null : { ...current.log, parts: [...current.log.parts, current.recorder.read()] };
};

export { logSoFar };
