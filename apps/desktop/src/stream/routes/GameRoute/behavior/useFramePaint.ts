/* @layer renderer-app @kind hook */
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { PictureKind } from '@rotp/stream-views';
import { GAME_VIEW_RESIZED_EVENT } from '@app/hooks/live-aspect.constants';
import { frameHub } from '../../../feed/frame-hub';
import type { FrameShot } from '../../../stream.type';

const paintShot = (canvas: HTMLCanvasElement, { width, height, pixels }: FrameShot): void => {
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    window.dispatchEvent(new Event(GAME_VIEW_RESIZED_EVENT));
  }
  canvas.getContext('2d')?.putImageData(new ImageData(pixels, width, height), 0, 0);
};

const useFramePaint = (canvasRef: RefObject<HTMLCanvasElement | null>, kind: PictureKind): boolean => {
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const state = { frameRequest: 0, shown: null as FrameShot | null };
    const paint = (): void => {
      state.frameRequest = 0;
      const canvas = canvasRef.current;
      const shot = frameHub.last(kind);
      if (!canvas || !shot || shot === state.shown) return;
      paintShot(canvas, shot);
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
