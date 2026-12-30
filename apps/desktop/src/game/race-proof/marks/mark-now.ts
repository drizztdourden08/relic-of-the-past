/* @layer renderer-lib @kind logic */
import { liveProof } from '../live-proof';

const markNow = (): string | null => liveProof.current?.mark ?? null;

export { markNow };
