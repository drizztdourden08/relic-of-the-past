/* @layer renderer-other @kind hook */
import { useEffect } from 'react';
import { useBootStore } from '@drizztdourden08/brock-react';
import { START_DELAY_MS } from './build-code.constants';
import { loadBuildInfo } from './load-build-info';

const useBuildInfoAtStart = (): void => {
  const ready = useBootStore((state) => state.phase === 'ready');
  useEffect(() => {
    if (!ready) return undefined;
    const timer = setTimeout(() => { void loadBuildInfo(); }, START_DELAY_MS);
    return () => clearTimeout(timer);
  }, [ready]);
};

export { useBuildInfoAtStart };
