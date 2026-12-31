/* @layer shared-run @kind types */
import type { RunBuild, RunCounts, RunMark, RunSeed, RunSetup, RunStatus } from '../record/run-record.type';

type RunChip = 'no-states' | 'states' | 'no-turbo' | 'turbo' | 'no-cheats' | 'cheats' | 'mods' | 'started-late' | 'save-edited' | 'crash' | 'copied' | 'dev-tools' | 'rules-changed' | 'race-ended';

interface RunCardRace {
  name: string;
  code: string;
  rulesKept: boolean;
}

interface RunCardFacts {
  status: RunStatus;
  realMs: number;
  gameMs: number;
  penaltyMs: number;
  seed: RunSeed | null;
  seedCode: string | null;
  sittings: number;
  counts: RunCounts;
  vanillaSafe: boolean;
  app: string;
  core: string;
  romSha1: string;
  builds: RunBuild[];
  chips: RunChip[];
  marks: RunMark[];
  code: string;
  race: RunCardRace | null;
}

interface SeedCardFacts {
  seed: RunSeed;
  seedCode: string;
  options: Readonly<Record<string, string | number | boolean>>;
  app: string;
  romSha1: string;
}

type SeedSetup = Pick<RunSetup, 'seed' | 'options' | 'app' | 'romSha1'>;

export type { RunCardFacts, RunCardRace, RunChip, SeedCardFacts, SeedSetup };
