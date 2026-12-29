/* @layer renderer-other @kind logic */
import { Capacitor } from '@capacitor/core';
import { createBuildChecker } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';
import { platformFiles } from '@app/storage/platform-files';
import type { BuildsPort } from '../../../builds-port.type';
import { downloadOnPhone } from '../download';
import { KEPT_LISTS_PATH } from './program-files.constants';
import { readProgramBuild } from './read-program-build';

const createCapacitorBuilds = (): BuildsPort => {
  const known: { build: Promise<RunBuild> | null } = { build: null };
  const { stateOf } = createBuildChecker({
    fetchText: async (url) => new TextDecoder().decode(await downloadOnPhone(url)),
    loadKept: () => platformFiles().readText(KEPT_LISTS_PATH),
    saveKept: (text) => platformFiles().writeText(KEPT_LISTS_PATH, text),
  });

  const program = async (): Promise<RunBuild | null> => {
    if (!Capacitor.isPluginAvailable('ProgramFiles')) return null;
    known.build ??= readProgramBuild();
    return known.build;
  };

  return { program, stateOf };
};

export { createCapacitorBuilds };
