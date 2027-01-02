/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { hushMaster, listenForHandheldSleep } from '@rotp/game-core';

const useHandheldSleep = (isRunning: boolean): boolean => {
  const [isAsleep, setIsAsleep] = useState(false);

  useEffect(() => {
    if (!isRunning) return undefined;
    const stop = listenForHandheldSleep(setIsAsleep);
    return () => {
      stop();
      setIsAsleep(false);
    };
  }, [isRunning]);

  useEffect(() => {
    if (!isAsleep) return undefined;
    hushMaster(true);
    return () => hushMaster(false);
  }, [isAsleep]);

  return isAsleep;
};

export { useHandheldSleep };
