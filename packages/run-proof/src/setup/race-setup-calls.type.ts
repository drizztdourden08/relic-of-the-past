/* @layer shared-run @kind types */
import type { ProofCall } from '../log/proof-log.type';

type FreeBits = readonly (readonly [slot: string, bits: number])[];

interface RaceSetupCalls {
  config: string;
  calls: ProofCall[];
  blobs: Uint8Array[];
  free: FreeBits;
  freeLines: readonly string[];
}

export type { FreeBits, RaceSetupCalls };
