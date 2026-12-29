/* @layer shared-types @kind types */
import type { BuildState } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';

interface BuildCodeInvokeContract {
  'build:program': () => Promise<RunBuild | null>;
  'build:check': (build: RunBuild) => Promise<BuildState>;
}

export type { BuildCodeInvokeContract };
