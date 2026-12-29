/* @layer renderer-lib @kind logic */
import { liveProof } from './live-proof';
import { settleProof } from './settle-proof';

const startProof = (): void => {
  liveProof.current?.recorder.start();
  settleProof();
};

export { startProof };
