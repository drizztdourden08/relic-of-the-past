/* @layer renderer-hooks @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { armLightScene, readCoreLight } from '@rotp/game-core';
import { READ_EVERY_MS } from '../LightStudio.constants';
import type { AreaShot } from './light-studio.type';
import { readAreaShot } from './read-area-shot';

const useAreaShot = (): { shot: AreaShot | null; readAgain: () => void } => {
  const [shot, setShot] = useState<AreaShot | null>(null);
  const readAgain = useCallback(() => setShot(readAreaShot()), []);

  useEffect(() => {
    if (shot) return undefined;
    const timer = window.setInterval(readAgain, READ_EVERY_MS);
    return () => window.clearInterval(timer);
  }, [readAgain, shot]);

  useEffect(() => {
    if (readCoreLight()) return undefined;
    armLightScene('record');
    return () => armLightScene('off');
  }, []);

  return { shot, readAgain };
};

export { useAreaShot };
