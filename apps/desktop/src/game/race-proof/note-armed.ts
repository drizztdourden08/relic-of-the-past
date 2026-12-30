/* @layer renderer-lib @kind logic */
import { liveProof } from './live-proof';
import { settleProof } from './settle-proof';

const noteArmed = (): void => {
  if (liveProof.current === null) return;
  liveProof.current.isArmed = true;
  settleProof();
};

export { noteArmed };
