/* @layer electron-main @kind logic */
import { handle } from '@drizztdourden08/brock-electron/main';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { createBuildChecker } from '@rotp/build-code';
import { answerBuildChallenge } from '@rotp/build-code/node';
import { createListPorts } from './create-list-ports';
import { programBuild } from './program-build';
import { programFolder } from './program-folder';

const registerBuildCodeHandlers = ({ log }: Pick<MainContext, 'log'>): void => {
  const checker = createBuildChecker(createListPorts());

  handle('build:program', () => programBuild().catch((error: unknown) => {
    log(`The build code could not be computed: ${String(error)}`);
    return null;
  }));

  handle('build:check', (_event, build) => checker.stateOf(build));

  handle('build:challenge', (_event, challenge) => answerBuildChallenge(programFolder(), challenge));
};

export { registerBuildCodeHandlers };
