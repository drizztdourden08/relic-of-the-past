/* @layer shared-run @kind types */
import type { ProofLog, ProofPart } from './proof-log.type';

type PackedPart = Omit<ProofPart, 'runs' | 'checks' | 'blobs'> & { runs: number; checks: number; blobs: number[] };

type PackedHead = Omit<ProofLog, 'v' | 'parts'> & { v: number; parts: PackedPart[] };

export type { PackedHead };
