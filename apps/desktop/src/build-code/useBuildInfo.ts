/* @layer renderer-other @kind hook */
import { useEffect } from 'react';
import type { BuildInfo } from '@rotp/build-code';
import { useBuildStore } from '@app/stores/build-store';
import { loadBuildInfo } from './load-build-info';

const useBuildInfo = (): BuildInfo | null => {
  const info = useBuildStore((state) => state.info);
  useEffect(() => { void loadBuildInfo(); }, []);
  return info;
};

export { useBuildInfo };
