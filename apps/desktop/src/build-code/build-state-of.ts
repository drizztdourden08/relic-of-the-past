/* @layer renderer-other @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { BuildState } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';

const buildStateOf = async (build: RunBuild): Promise<BuildState> => {
  try {
    return await getPlatform().builds?.stateOf(build) ?? 'unchecked';
  } catch {
    return 'unchecked';
  }
};

export { buildStateOf };
