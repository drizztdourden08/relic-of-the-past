/* @layer shared-run @kind types */
type CallArg = number | string | null;

interface ProofCall {
  tick: number;
  name: string;
  returns: string | null;
  types: string[];
  args: CallArg[];
  result: number | null;
  data: [arg: number, blob: number][];
  fixed: [address: number, blob: number][];
}

interface ProofBoot {
  config: string;
  save: number | null;
  files: [path: string, blob: number][];
}

interface ProofPart {
  boot: ProofBoot;
  startedAt: number | null;
  setupCalls: number;
  pauses: number[];
  free: [slot: string, bits: number][];
  calls: ProofCall[];
  runs: Uint32Array;
  checks: Uint32Array;
  blobs: Uint8Array[];
}

interface ProofLog {
  v: 1;
  race: string;
  app: string;
  core: string;
  assets: string;
  parts: ProofPart[];
}

type ProofLogHead = Pick<ProofLog, 'race' | 'app' | 'core' | 'assets'>;

export type { CallArg, ProofBoot, ProofCall, ProofLog, ProofLogHead, ProofPart };
