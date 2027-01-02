/* @layer renderer-lib @kind hook */
import { useEffect, useState } from 'react';
import { wasmHostBirdAsked, wasmHostBirdSetWanted } from '@rotp/game-core';
import { pointLanding } from './point-landing';
import { LOOK_MS } from './world-lists.constants';

const useBirdMap = (canShow: boolean): boolean => {
  const [isAsked, setAsked] = useState(false);

  useEffect(() => {
    if (!canShow) return undefined;
    wasmHostBirdSetWanted(true);
    const timer = setInterval(() => {
      setAsked(wasmHostBirdAsked());
      pointLanding();
    }, LOOK_MS);
    return () => {
      clearInterval(timer);
      setAsked(false);
      wasmHostBirdSetWanted(false);
    };
  }, [canShow]);

  return isAsked;
};

export { useBirdMap };
