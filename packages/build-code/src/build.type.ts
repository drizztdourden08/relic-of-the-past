/* @layer packages @kind types */
import type { RunBuild } from '@rotp/run-record';

type BuildState = 'official' | 'changed' | 'development' | 'unchecked';

interface BuildInfo extends RunBuild {
  code: string | null;
  state: BuildState;
}

interface ProgramFile {
  path: string;
  sha256: string;
}

interface OfficialBuild {
  version: string;
  system: string;
  hash: string;
}

interface OfficialBuildList {
  kind: string;
  v: number;
  builds: OfficialBuild[];
}

interface BuildListPorts {
  fetchText: (url: string) => Promise<string>;
  loadKept: () => Promise<string | null>;
  saveKept: (text: string) => Promise<void>;
}

interface BuildChecker {
  stateOf: (build: RunBuild) => Promise<BuildState>;
}

export type { BuildChecker, BuildInfo, BuildListPorts, BuildState, OfficialBuild, OfficialBuildList, ProgramFile };
