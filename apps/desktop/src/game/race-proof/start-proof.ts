/* @layer renderer-lib @kind logic */
import { liveProof } from './live-proof';

const startProof = (): void => { liveProof.current?.recorder.start(); };

export { startProof };
