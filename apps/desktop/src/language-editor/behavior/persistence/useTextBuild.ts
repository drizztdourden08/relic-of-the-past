/* @layer renderer-components @kind hook */
import { useCallback, useRef, useState } from 'react';
import { buildFailureOf } from './build-failure-of';

const useTextBuild = () => {
  const [building, setBuilding] = useState(false);
  const [buildError, setBuildError] = useState<string | null>(null);
  const latest = useRef(0);

  const clear = useCallback(() => {
    latest.current += 1;
    setBuilding(false);
    setBuildError(null);
  }, []);

  const build = useCallback(async (id: string): Promise<void> => {
    latest.current += 1;
    const at = latest.current;
    setBuilding(true);
    setBuildError(null);
    const failure = await buildFailureOf(id);
    if (latest.current !== at) return;
    setBuilding(false);
    setBuildError(failure);
  }, []);

  return { building, buildError, build, clear };
};

export { useTextBuild };
