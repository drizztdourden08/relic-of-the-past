/* @layer renderer-lib @kind logic */
import { liveProof } from './live-proof';

const raceIsRecorded = (): boolean => liveProof.current?.recorder.isStarted() ?? false;

export { raceIsRecorded };
