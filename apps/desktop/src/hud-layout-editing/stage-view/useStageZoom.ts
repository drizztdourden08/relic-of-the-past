/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useState } from 'react';
import { CENTRED } from './stage-view.constants';
import type { StagePan, StageZoom, ZoomLevel } from './stage-view.type';

const useStageZoom = (): StageZoom => {
  const [level, setLevelState] = useState<ZoomLevel>('fit');
  const [pan, setPan] = useState<StagePan>(CENTRED);

  const setLevel = useCallback((next: ZoomLevel) => {
    setLevelState(next);
    if (next === 'fit') setPan(CENTRED);
  }, []);

  return useMemo(() => ({ level, pan, setLevel, setPan }), [level, pan, setLevel]);
};

export { useStageZoom };
