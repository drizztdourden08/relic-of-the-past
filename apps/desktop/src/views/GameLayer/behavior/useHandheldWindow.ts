/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import { wasmGetHandheldWindow } from '@rotp/game-core';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import type { BufferSize } from '../GameLayer.type';
import { WINDOW_DOTS } from './handheld-window.constants';

const useHandheldWindow = (bufSize: BufferSize, isRunning: boolean): { isWindow: boolean; shown: BufferSize } => {
  const [isWindow, setIsWindow] = useState(false);

  useEffect(() => {
    if (!isRunning) return undefined;
    let raf = 0;
    const look = (): void => {
      raf = requestAnimationFrame(look);
      setIsWindow(wasmGetHandheldWindow() !== null);
    };
    raf = requestAnimationFrame(look);
    return () => cancelAnimationFrame(raf);
  }, [isRunning]);

  const shown = useMemo(() => (
    isWindow ? { w: WINDOW_DOTS.w * BUFFER_OVERSAMPLE, h: WINDOW_DOTS.h * BUFFER_OVERSAMPLE } : bufSize
  ), [bufSize, isWindow]);
  return { isWindow, shown };
};

export { useHandheldWindow };
