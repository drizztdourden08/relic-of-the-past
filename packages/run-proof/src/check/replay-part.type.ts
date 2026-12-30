/* @layer shared-run @kind types */
import type { ProofCore } from '../core/proof-core.type';
import type { ProofPart } from '../log/proof-log.type';

interface ReplayInput {
  part: ProofPart;
  makeCore: () => Promise<ProofCore>;
  assets: Uint8Array;
  rest?: () => Promise<void>;
}

interface ReplayedPart {
  checks: Uint32Array;
  saves: Set<number>;
  frames: number;
}

export type { ReplayedPart, ReplayInput };
