/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { runBuilds } from '@rotp/run-record';
import type { RunBuild, RunRecord } from '@rotp/run-record';
import { useBuildInfo, useBuildsText } from '@app/build-code';

const useRaceBuild = (run: RunRecord | null): string | null => {
  const info = useBuildInfo();
  const builds = useMemo((): readonly RunBuild[] => {
    const played = run === null ? [] : runBuilds(run);
    if (played.length > 0) return played;
    return info === null ? [] : [{ version: info.version, system: info.system, hash: info.hash }];
  }, [run, info]);
  return useBuildsText(builds);
};

export { useRaceBuild };
