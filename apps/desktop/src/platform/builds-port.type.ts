/* @layer renderer-other @kind types */
import type { BuildChallenge } from '@drizztdourden08/archipelia-lobby-protocol';
import type { BuildState, ChallengeAnswer } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';

interface BuildsPort {
  program: () => Promise<RunBuild | null>;
  stateOf: (build: RunBuild) => Promise<BuildState>;
  answer?: (challenge: BuildChallenge) => Promise<ChallengeAnswer>;
}

export type { BuildsPort };
