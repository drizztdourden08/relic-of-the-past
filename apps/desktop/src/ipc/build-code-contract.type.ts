/* @layer shared-types @kind types */
import type { BuildChallenge } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildState, ChallengeAnswer } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';

interface BuildCodeInvokeContract {
  'build:program': () => Promise<RunBuild | null>;
  'build:check': (build: RunBuild) => Promise<BuildState>;
  'build:challenge': (challenge: BuildChallenge) => Promise<ChallengeAnswer>;
}

export type { BuildCodeInvokeContract };
