/* @layer shared-run @kind types */
import type { ProofCore } from '../core/proof-core.type';
import type { ProofBoot, ProofPart } from '../log/proof-log.type';
import type { BlobStore } from '../log/blob-store.type';

interface PartRecorderInput {
  core: ProofCore;
  boot: ProofBoot;
  store: BlobStore;
}

interface PartRecorder {
  start: () => void;
  isStarted: () => boolean;
  read: () => ProofPart;
}

type CallLogger = (name: string, returns: string | null, types: string[], args: unknown[]) => unknown;

export type { CallLogger, PartRecorder, PartRecorderInput };
