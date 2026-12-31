/* @layer shared-run @kind types */
type RunStatus = 'running' | 'break' | 'finished' | 'given-up';

type RunMark = 'states' | 'turbo' | 'cheats' | 'mods' | 'dev-tools' | 'save-edited' | 'started-late' | 'copied' | 'crash' | 'rules-changed' | 'race-ended';

type RunEventId = string;

type RunSlot = 0 | 1 | 2;

interface SplitDef {
  id: string;
  name: string | null;
  event: RunEventId;
}

interface SplitTime {
  id: string;
  realMs: number;
  frames: number;
  penaltyMs: number;
}

interface RunRules {
  saveStates: boolean;
  loadPenaltyMs: number;
  turbo: boolean;
  cheats: boolean;
}

interface RunSeed {
  kind: 'local' | 'online';
  name: string;
  options: string;
  placement: string | null;
}

interface RunRace {
  name: string;
  code: string;
  pauseStops: boolean;
}

interface RunSetup {
  app: string;
  core: string;
  romSha1: string;
  vanillaSafe: boolean;
  options: Readonly<Record<string, string | number | boolean>>;
  seed: RunSeed | null;
  splits: readonly SplitDef[];
  rules: RunRules;
  race?: RunRace;
}

interface RunBuild {
  version: string;
  system: string;
  hash: string | null;
}

interface RunLogEntry {
  kind: 'split' | 'splits-matched' | 'mark' | 'build' | 'finish' | 'forfeit';
  detail: string;
  realMs: number;
  frames: number;
  link: string;
}

interface RunSitting {
  from: number;
  to: number | null;
}

interface RunCounts {
  deaths: number;
  saveQuits: number;
  resets: number;
  stateSaves: number;
  stateLoads: number;
}

interface RunProof {
  state: 'confirmed' | 'slow' | 'different' | 'unchecked';
  frame: number | null;
  reason: string | null;
  slowPercent: number;
  marks: number;
}

interface RunRecord {
  v: 1;
  id: string;
  slot: RunSlot;
  status: RunStatus;
  setup: RunSetup;
  realMs: number;
  frames: number;
  sittings: RunSitting[];
  counts: RunCounts;
  penaltyMs: number;
  marks: RunMark[];
  taken: SplitTime[];
  savedSplits: string[];
  log: RunLogEntry[];
  code: string | null;
  proof?: RunProof;
}

interface OpenRunInput {
  id: string;
  slot: RunSlot;
  setup: RunSetup;
  at: number;
  late: boolean;
}

interface StateStampRun {
  id: string;
  splits: string[];
}

export type {
  OpenRunInput, RunBuild, RunCounts, RunEventId, RunLogEntry, RunMark, RunProof, RunRace, RunRecord, RunRules, RunSeed, RunSetup, RunSitting, RunSlot,
  RunStatus, SplitDef, SplitTime, StateStampRun,
};
