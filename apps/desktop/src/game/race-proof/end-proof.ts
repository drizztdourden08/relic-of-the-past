/* @layer renderer-lib @kind logic */
import { liveProof } from './live-proof';
import { saveProof } from './save-proof';

const endProof = async (): Promise<void> => {
  const { current } = liveProof;
  if (current === null) return;
  current.timers.forEach(clearInterval);
  const saved = saveProof();
  liveProof.current = null;
  await saved;
};

export { endProof };
