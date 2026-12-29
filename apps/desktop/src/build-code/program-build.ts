/* @layer renderer-other @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { RunBuild } from '@rotp/run-record';

const programBuild = async (): Promise<RunBuild | null> => {
  try {
    return await getPlatform().builds?.program() ?? null;
  } catch {
    return null;
  }
};

export { programBuild };
