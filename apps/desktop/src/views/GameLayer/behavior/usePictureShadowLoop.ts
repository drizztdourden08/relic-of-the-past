/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { createShadowRenderer } from '@rotp/game-core';
import type { ShadowRenderer } from '@rotp/game-core';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import { applyShadowScreen } from './apply-shadow-screen';
import { overworldShadowScreen } from './overworld-shadow-screen';
import type { ShadowLoopParams } from './useShadowCastingLoop.type';
import type { ShadowSource } from './picture-source.type';

const usePictureShadowLoop = (params: ShadowLoopParams, source: ShadowSource): void => {
  const { status, canvasKey, canvasRef, shadowCanvasRef, shadowRendererRef, shadowProjectRef, shadowCastingRef } = params;
  const prevScreenIdRef = useRef(-1);

  useCanvasOverlayLoop<ShadowRenderer>({
    status,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: shadowCanvasRef,
    rendererRef: shadowRendererRef,
    setup: async () => {
      prevScreenIdRef.current = -1;
      try {
        shadowProjectRef.current = await source.loadProject();
      } catch {
        shadowProjectRef.current = null;
      }
      return source.watchProject((project) => { shadowProjectRef.current = project; });
    },
    createRenderer: (fxCanvas) => createShadowRenderer(fxCanvas),
    onFrame: ({ renderer, gameCanvas, fxCanvas, time }) => {
      const project = shadowProjectRef.current;
      if (gameCanvas.width !== fxCanvas.width || gameCanvas.height !== fxCanvas.height) {
        renderer.resize(gameCanvas.width, gameCanvas.height);
      }
      if (!shadowCastingRef.current || !project) {
        renderer.setEnabled(false);
        renderer.render(gameCanvas, time);
        return;
      }

      const screenId = overworldShadowScreen(renderer, source.viewport());
      if (screenId !== prevScreenIdRef.current || source.isDirty()) {
        prevScreenIdRef.current = screenId;
        applyShadowScreen(renderer, project, screenId);
      }

      renderer.setDebugMode(source.debugMode());
      renderer.render(gameCanvas, time);
    },
  });
};

export { usePictureShadowLoop };
