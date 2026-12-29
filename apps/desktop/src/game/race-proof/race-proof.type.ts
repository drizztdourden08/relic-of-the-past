/* @layer renderer-lib @kind types */
import type { EmscriptenModule } from '@rotp/game-core';
import type { PartRecorder, ProofLog, ProofResult } from '@rotp/run-proof';

interface ProofBootInput {
  module: EmscriptenModule;
  assets: Uint8Array;
  config: string;
  save: Uint8Array | null;
  files: Record<string, Uint8Array>;
}

interface LiveProof {
  profileId: string;
  log: ProofLog;
  recorder: PartRecorder;
  assets: Uint8Array;
  timer: ReturnType<typeof setInterval>;
}

interface ProofJob {
  log: ProofLog;
  assets: Uint8Array;
  glue: string;
  core: WebAssembly.Module;
}

type ProofAnswer = { ok: true; result: ProofResult } | { ok: false; error: string };

export type { LiveProof, ProofAnswer, ProofBootInput, ProofJob };
