/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import type { RefObject } from 'react';
import { wasmGetViewportInfo } from '@rotp/game-core';
import type { RibbonLook } from '@rotp/game-core';
import { usePictureSwipeStore } from '@app/stores/picture-swipe-store';
import { PREPARE_AFTER_MS } from '../PictureSwipe.constants';
import { createSwipeEngine } from './create-swipe-engine';

const usePictureSwipe = (
  refs: { game: RefObject<HTMLCanvasElement | null>; original: RefObject<HTMLCanvasElement | null>; ribbon: RefObject<HTMLCanvasElement | null> },
  look: RibbonLook, isStill: boolean,
): void => {
  const { game, original, ribbon } = refs;

  useEffect(() => {
    if (!original.current || !ribbon.current) return undefined;
    const engine = createSwipeEngine({ original: original.current, ribbon: ribbon.current, look, isStill });
    let request = 0;
    const follow = (time: number): void => {
      const viewport = wasmGetViewportInfo();
      const goesOn = game.current && viewport ? engine.frame(game.current, viewport, time) : usePictureSwipeStore.getState().isMoving;
      request = goesOn ? requestAnimationFrame(follow) : 0;
    };
    const wake = (): void => {
      if (request === 0) request = requestAnimationFrame(follow);
    };
    const prepare = window.setTimeout(() => {
      const viewport = wasmGetViewportInfo();
      if (game.current && viewport) engine.prepare(game.current, viewport);
    }, PREPARE_AFTER_MS);
    const stop = usePictureSwipeStore.subscribe(({ isMoving }) => { if (isMoving) wake(); });
    return () => {
      stop();
      window.clearTimeout(prepare);
      cancelAnimationFrame(request);
      engine.dispose();
    };
  }, [game, original, ribbon, look, isStill]);

  useEffect(() => () => usePictureSwipeStore.getState().reset(), []);
};

export { usePictureSwipe };
