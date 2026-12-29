/* @layer renderer-hooks @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { armLightScene, readCoreLight } from '@rotp/game-core';
import { READ_EVERY_MS } from '../LightStudio.constants';
import type { AreaShot } from './light-studio.type';
import { readAreaShot } from './read-area-shot';

const useAreaShot = (isGameRunning: boolean): { shot: AreaShot | null; readAgain: () => void } => {
  const [shot, setShot] = useState<AreaShot | null>(null);
  const readAgain = useCallback(() => setShot(readAreaShot()), []);

  useEffect(() => {
    if (shot || !isGameRunning) return undefined;
    const timer = window.setInterval(readAgain, READ_EVERY_MS);
    return () => window.clearInterval(timer);
  }, [isGameRunning, readAgain, shot]);

  useEffect(() => {
    if (!isGameRunning || readCoreLight()) return undefined;
    armLightScene('studio', 'record');
    return () => armLightScene('studio', 'off');
  }, [isGameRunning]);

  return { shot, readAgain };
};

export { useAreaShot };
