/* @layer renderer-lib @kind logic */
import type { LiveProof } from './race-proof.type';

const liveProof: { current: LiveProof | null; job: Promise<void> } = { current: null, job: Promise.resolve() };

export { liveProof };
