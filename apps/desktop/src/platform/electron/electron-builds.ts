/* @layer renderer-other @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import type { BuildsPort } from '../builds-port.type';

const createElectronBuilds = (): BuildsPort => ({
  program: () => requireHostApi().getProgramBuild(),
  stateOf: (build) => requireHostApi().checkBuild(build),
  answer: (challenge) => requireHostApi().answerBuildChallenge(challenge),
});

export { createElectronBuilds };
