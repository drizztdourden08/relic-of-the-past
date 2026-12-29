/* @layer electron-main @kind logic */
import { handle } from '@drizztdourden08/brock-electron/main';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { createBuildChecker } from '@rotp/build-code';
import { createListPorts } from './create-list-ports';
import { programBuild } from './program-build';

const registerBuildCodeHandlers = ({ log }: Pick<MainContext, 'log'>): void => {
  const checker = createBuildChecker(createListPorts());

  handle('build:program', () => programBuild().catch((error: unknown) => {
    log(`The build code could not be computed: ${String(error)}`);
    return null;
  }));

  handle('build:check', (_event, build) => checker.stateOf(build));
};

export { registerBuildCodeHandlers };
