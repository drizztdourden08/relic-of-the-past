/* @layer renderer-lib @kind types */
import type { EmscriptenModule } from '@rotp/game-core';
import type { CountedEngine } from '@rotp/mod-rules';
import type { PartRecorder, ProofCore, ProofLog, ProofResult, RaceSetupCalls } from '@rotp/run-proof';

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
  isArmed: boolean;
  mark: string | null;
  timers: ReturnType<typeof setInterval>[];
}

interface ProofJob {
  log: ProofLog;
  here: Pick<ProofLog, 'race' | 'core' | 'assets'>;
  setups: (RaceSetupCalls | null)[];
  assets: Uint8Array;
  glue: string;
  core: WebAssembly.Module;
  rules: CountedEngine | null;
}

type CoreFactory = (options: object) => Promise<ProofCore>;

type ProofAnswer = { ok: true; result: ProofResult } | { ok: false; error: string };

export type { CoreFactory, LiveProof, ProofAnswer, ProofBootInput, ProofJob };
