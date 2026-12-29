/* @layer renderer-lib @kind logic */
import { liveProof } from './live-proof';

const settleProof = (): void => {
  const { current } = liveProof;
  if (current?.isArmed === true && current.recorder.isStarted()) current.recorder.settle();
};

export { settleProof };
