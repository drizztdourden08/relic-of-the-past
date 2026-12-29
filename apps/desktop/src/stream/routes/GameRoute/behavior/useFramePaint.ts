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
    const state = { frameRequest: 0 };
    const paintShot = createShotPainter();
    const show = (shot: FrameShot | null): void => {
      const canvas = canvasRef.current;
      if (!canvas || !shot) return;
      paintShot(canvas, shot, useStreamStore.getState().slices.picture);
      setPainted(true);
    };
    const paint = (): void => {
      show(frameHub.next(kind));
      state.frameRequest = frameHub.hasNext(kind) ? requestAnimationFrame(paint) : 0;
    };
    const ask = (): void => {
      if (state.frameRequest === 0) state.frameRequest = requestAnimationFrame(paint);
    };
    show(frameHub.last(kind));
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
