/* @layer shared-run @kind types */
import type { ProofCore } from '../core/proof-core.type';
import type { BlobStore } from '../log/blob-store.type';
import type { ProofBoot, ProofCall, ProofPart } from '../log/proof-log.type';

interface PartRecorderInput {
  core: ProofCore;
  boot: ProofBoot;
  store: BlobStore;
}

interface PartRecorder {
  start: () => void;
  isStarted: () => boolean;
  settle: () => void;
  read: () => ProofPart;
}

type CallLogger = ProofCore['ccall'];

interface CallNotesInput extends Pick<PartRecorderInput, 'core' | 'store'> {
  raw: CallLogger;
  tickNow: () => number;
}

interface CallNotes {
  calls: ProofCall[];
  call: CallLogger;
  memory: CallLogger;
  file: (path: string, data: Uint8Array | string) => void;
}

export type { CallLogger, CallNotes, CallNotesInput, PartRecorder, PartRecorderInput };
