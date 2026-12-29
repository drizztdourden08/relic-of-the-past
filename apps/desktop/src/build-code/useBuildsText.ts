/* @layer renderer-other @kind hook */
import { useEffect, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { BuildState } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';
import { buildStateOf } from './build-state-of';
import { buildsText } from './builds-text';
import { NO_STATES } from './build-code.constants';

const useBuildsText = (builds: readonly RunBuild[]): string | null => {
  const t = useT();
  const [states, setStates] = useState<readonly BuildState[]>(NO_STATES);
  useEffect(() => {
    let live = true;
    setStates(NO_STATES);
    void Promise.all(builds.map(buildStateOf)).then((found) => { if (live) setStates(found); });
    return () => { live = false; };
  }, [builds]);
  return builds.length === 0 ? null : buildsText(builds, states, t);
};

export { useBuildsText };
