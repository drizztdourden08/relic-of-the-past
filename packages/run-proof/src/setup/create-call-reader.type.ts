/* @layer shared-run @kind types */
import type { ProofCall } from '../log/proof-log.type';

interface CallReader {
  slotOf: (call: ProofCall) => string;
  valueOf: (call: ProofCall, blobs: readonly Uint8Array[]) => string;
}

export type { CallReader };
