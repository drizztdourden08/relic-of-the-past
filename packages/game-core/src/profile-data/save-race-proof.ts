/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { raceProofPath } from './race-proof-path';

const saveRaceProof = (files: FileStore, p: string, packed: Uint8Array): Promise<void> => files.writeBytes(raceProofPath(p), packed);

export { saveRaceProof };
