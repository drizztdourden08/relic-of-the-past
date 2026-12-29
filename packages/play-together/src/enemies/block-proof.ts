/* @layer shared-together @kind logic */
import { PROOF_PRIME, PROOF_START } from './enemies.constants';

const blockProof = (block: Uint8Array): number => {
  const hash = block.reduce((sum, byte) => Math.imul(sum ^ byte, PROOF_PRIME), PROOF_START);
  return ((hash >>> 16) ^ hash) & 0xffff;
};

export { blockProof };
