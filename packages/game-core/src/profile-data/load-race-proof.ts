/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { raceProofPath } from './race-proof-path';

const loadRaceProof = (files: FileStore, p: string): Promise<Uint8Array | null> => files.readBytes(raceProofPath(p));

export { loadRaceProof };
