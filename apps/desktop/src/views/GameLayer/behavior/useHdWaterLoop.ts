/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { createWaterRenderer, waterFeed } from '@rotp/game-core';
import type { WaterRenderer } from '@rotp/game-core';
import { drawHdWater } from './draw-hd-water';
import { keepPace } from './keep-pace';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { WaterLoopParams } from './useHdWater.type';
import { FIRST_PATIENCE, PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const useHdWaterLoop = (params: WaterLoopParams): void => {
  const { status, canvasKey, canvasRef, fxCanvasRef, shadowCanvasRef, waterCanvasRef } = params;
  const rendererRef = useRef<WaterRenderer | null>(null);
  const paceRef = useRef<LitPace>({ slowFrames: 0, frames: 0, lastTime: 0, step: 0, calmRounds: 0, patience: FIRST_PATIENCE, isTrying: false });

  useCanvasOverlayLoop<WaterRenderer>({
    status,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: waterCanvasRef,
    rendererRef,
    createRenderer: createWaterRenderer,
    onFrame: ({ renderer, fxCanvas, time }) => {
      const pace = paceRef.current, isLit = shadowCanvasRef.current?.hidden === false;
      const isDrawn = drawHdWater({ renderer, canvas: fxCanvas, picture: fxCanvasRef.current, isLit, step: pace.step });
      const isResting = waterFeed.scene !== null && pace.step >= PICTURE_STEPS.length;
      if (isDrawn || isResting) keepPace(pace, time);
    },
  });
};

export { useHdWaterLoop };
