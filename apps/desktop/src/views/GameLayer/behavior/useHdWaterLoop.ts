/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { createWaterRenderer, waterFeed } from '@rotp/game-core';
import type { WaterRenderer } from '@rotp/game-core';
import { drawHdWater } from './draw-hd-water';
import { keepPace } from './keep-pace';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { WaterLoopParams } from './useHdWater.type';
import { waterOfRoom } from './water-of-room';
import { FIRST_PATIENCE, PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitPace } from './useShadowCastingLoop.type';

const useHdWaterLoop = (params: WaterLoopParams): void => {
  const { status, isWanted, canvasKey, canvasRef, pictureNow, shadowCanvasRef, waterCanvasRef, roomWaterRef } = params;
  const rendererRef = useRef<WaterRenderer | null>(null);
  const paceRef = useRef<LitPace>({ slowFrames: 0, frames: 0, lastTime: 0, step: 0, calmRounds: 0, patience: FIRST_PATIENCE, isTrying: false });

  useCanvasOverlayLoop<WaterRenderer>({
    status,
    effect: 'water',
    isWanted,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: waterCanvasRef,
    rendererRef,
    createRenderer: (canvas) => {
      const made = createWaterRenderer(canvas);
      return made && {
        ...made,
        dispose: () => {
          roomWaterRef.current = null;
          made.dispose();
        },
      };
    },
    onFrame: ({ renderer, fxCanvas, time }) => {
      const pace = paceRef.current, isLit = shadowCanvasRef.current?.hidden === false;
      const draw = { renderer, canvas: fxCanvas, picture: pictureNow(time), step: pace.step };
      roomWaterRef.current = (plain) => waterOfRoom({ ...draw, plain });
      const isDrawn = drawHdWater({ ...draw, isLit });
      const isResting = waterFeed.scene !== null && pace.step >= PICTURE_STEPS.length;
      if (isDrawn || isResting) keepPace(pace, time);
    },
  });
};

export { useHdWaterLoop };
