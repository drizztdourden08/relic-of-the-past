/* @layer shared-run @kind types */
import type { ProofPart } from '../log/proof-log.type';
import type { ReplayedPart } from './replay-part.type';

interface PlayedPart {
  part: ProofPart;
  index: number;
  played: ReplayedPart;
  savesBefore: Set<number> | null;
  save: number | null;
}

export type { PlayedPart };
