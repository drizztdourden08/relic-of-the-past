/* @layer shared-run @kind types */
import type { ProofMods } from './proof-mods.type';
import type { SeenMarks } from '../marks/proof-mark.type';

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
  own: Readonly<Record<string, unknown>>;
  calls: ProofCall[];
  runs: Uint32Array;
  checks: Uint32Array;
  blobs: Uint8Array[];
  mods?: ProofMods;
}

interface ProofLog {
  v: 2;
  race: string;
  app: string;
  core: string;
  assets: string;
  parts: ProofPart[];
  seen: SeenMarks[];
}

type ProofLogHead = Pick<ProofLog, 'race' | 'app' | 'core' | 'assets'>;

export type { CallArg, ProofBoot, ProofCall, ProofLog, ProofLogHead, ProofPart };
