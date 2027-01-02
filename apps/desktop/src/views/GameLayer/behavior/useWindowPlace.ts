/* @layer renderer-components @kind hook */
import { useLayoutEffect, useMemo } from 'react';
import { wasmGetHandheldWindow } from '@rotp/game-core';
import { BUFFER_OVERSAMPLE } from '@app/hooks/use-canvas-fit.constants';
import type { DisplaySize } from '../GameLayer.type';
import { WINDOW_DOTS } from './handheld-window.constants';
import type { WindowPlaceParams } from './handheld-window.type';
import { windowShift } from './window-shift';

const useWindowPlace = ({ containerRef, bufSize, align, fitSize, isWindow }: WindowPlaceParams): DisplaySize => {
  const { width, height } = fitSize;

  useLayoutEffect(() => {
    const box = containerRef.current;
    if (!box || !isWindow) return undefined;
    let raf = 0;
    const place = (): void => {
      raf = requestAnimationFrame(place);
      const at = wasmGetHandheldWindow();
      if (at === null) return;
      const { x, y, left, top } = windowShift({ at, bufSize, align, dot: { w: width / WINDOW_DOTS.w, h: height / WINDOW_DOTS.h } });
      box.style.setProperty('--window-x', `${x}px`);
      box.style.setProperty('--window-y', `${y}px`);
      box.style.setProperty('--frame-left', `${left}px`);
      box.style.setProperty('--frame-top', `${top}px`);
    };
    box.style.setProperty('--window-wide', `${width}px`);
    box.style.setProperty('--window-tall', `${height}px`);
    place();
    return () => cancelAnimationFrame(raf);
  }, [align, bufSize, containerRef, height, isWindow, width]);

  return useMemo(() => (isWindow ? {
    width: (width * bufSize.w) / BUFFER_OVERSAMPLE / WINDOW_DOTS.w,
    height: (height * bufSize.h) / BUFFER_OVERSAMPLE / WINDOW_DOTS.h,
  } : fitSize), [bufSize, fitSize, height, isWindow, width]);
};

export { useWindowPlace };
