/* @layer renderer-other @kind types */
import type { BuildState } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';

interface BuildsPort {
  program: () => Promise<RunBuild | null>;
  stateOf: (build: RunBuild) => Promise<BuildState>;
}

export type { BuildsPort };
