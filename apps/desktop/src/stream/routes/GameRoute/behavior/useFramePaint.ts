/* @layer renderer-app @kind hook */
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { PictureKind } from '@rotp/stream-views';
import { frameHub } from '../../../feed/frame-hub';
import { useStreamStore } from '../../../store/useStreamStore';
import type { FrameShot } from '../../../stream.type';
import { createShotPainter } from './create-shot-painter';

const useFramePaint = (canvasRef: RefObject<HTMLCanvasElement | null>, kind: PictureKind): boolean => {
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const state = { frameRequest: 0, shown: null as FrameShot | null };
    const paintShot = createShotPainter();
    const paint = (): void => {
      state.frameRequest = 0;
      const canvas = canvasRef.current;
      const shot = frameHub.last(kind);
      if (!canvas || !shot || shot === state.shown) return;
      paintShot(canvas, shot, useStreamStore.getState().slices.picture);
      state.shown = shot;
      setPainted(true);
    };
    const ask = (): void => {
      if (state.frameRequest === 0) state.frameRequest = requestAnimationFrame(paint);
    };
    ask();
    const stop = frameHub.listen(ask);
    return () => {
      stop();
      cancelAnimationFrame(state.frameRequest);
    };
  }, [canvasRef, kind]);

  return painted;
};

export { useFramePaint };
