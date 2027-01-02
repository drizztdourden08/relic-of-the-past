/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { forgetBuilds } from '@rotp/game-core';
import { performanceOverlays } from './performance-overlays';
import { needsPicture } from './needs-picture';
import { openArrival } from './open-arrival';
import { openingTurn } from './opening-turn';
import { watchArrival } from './watch-arrival';
import type { CanvasOverlayLoopConfig, Disposable } from './useCanvasOverlayLoop.type';

const useCanvasOverlayLoop = <R extends Disposable>(config: CanvasOverlayLoopConfig<R>): void => {
  const { status, effect, isWanted = true, isLast = false, canvasKey, gameCanvasRef, fxCanvasRef, rendererRef, setup, createRenderer, onFrame } = config;

  useEffect(() => {
    if (status !== 'running' || !isWanted) return;
    const gameCanvas = gameCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!gameCanvas || !fxCanvas) return;

    let cancelled = false;
    let rafId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let teardown: (() => void) | void;
    let opened: R | null = null;
    const close = (): void => {
      forgetBuilds(fxCanvas);
      opened?.dispose();
      opened = null;
      rendererRef.current = null;
    };

    const start = async () => {
      teardown = await setup?.({ gameCanvas, fxCanvas });
      if (effect) await openingTurn();
      if (cancelled) return;

      fxCanvas.width = gameCanvas.width;
      fxCanvas.height = gameCanvas.height;

      if (effect) openArrival(fxCanvas);
      const renderer = createRenderer(fxCanvas), arrival = watchArrival(effect, fxCanvas);
      if (!renderer) return;
      opened = renderer;

      const loop = (time: number) => {
        const state = arrival(time);
        if (state === 'failed') {
          close();
          return;
        }
        if (state === 'ready' && (!effect || needsPicture(time))) {
          rendererRef.current = renderer;
          const name = effect ?? 'picture', began = performanceOverlays.start(name, fxCanvas);
          onFrame({ renderer, gameCanvas, fxCanvas, time });
          performanceOverlays.end(name, fxCanvas, began);
        }
        if (isLast) timer = setTimeout(() => { rafId = requestAnimationFrame(loop); }, 0);
        else rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    };

    const startAfterSdlSizesCanvas = requestAnimationFrame(() => { void start(); });

    return () => {
      cancelled = true;
      cancelAnimationFrame(startAfterSdlSizesCanvas);
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      teardown?.();
      close();
    };
  }, [status, canvasKey, isWanted]);
};

export { useCanvasOverlayLoop };
