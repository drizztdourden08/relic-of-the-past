/* @layer renderer-lib @kind logic */
import { store } from '@rotp/game-core';
import { packProof, unpackProof } from '@rotp/run-proof';
import type { ProofLog } from '@rotp/run-proof';
import { platformFiles } from '../platform-files';
import { zipBytes } from './zip-bytes';

const proofStore = {
  save: async (profileId: string, proof: ProofLog): Promise<number> => {
    const zipped = await zipBytes(packProof(proof), new CompressionStream('gzip'));
    await store.saveRaceProof(platformFiles(), profileId, zipped);
    return zipped.length;
  },
  load: async (profileId: string): Promise<ProofLog | null> => {
    const zipped = await store.loadRaceProof(platformFiles(), profileId);
    return zipped === null ? null : unpackProof(await zipBytes(zipped, new DecompressionStream('gzip')));
  },
};

export { proofStore };
