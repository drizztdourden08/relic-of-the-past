/* @layer renderer-lib @kind logic */
import { log } from '@app/log-bus';
import { proofStore } from '@app/storage/proof-store';
import { liveProof } from './live-proof';
import { logSoFar } from './log-so-far';

const saveProof = (): Promise<void> => {
  const { current } = liveProof;
  const proof = logSoFar();
  if (current === null || proof === null) return liveProof.job;
  liveProof.job = liveProof.job.then(async () => { await proofStore.save(current.profileId, proof); }).catch((error: unknown) => {
    log.app(`[Race] The proof was not saved: ${error instanceof Error ? error.message : String(error)}`, 'warn');
  });
  return liveProof.job;
};

export { saveProof };
