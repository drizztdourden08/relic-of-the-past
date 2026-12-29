/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { createEdgeGlowRenderer } from '@rotp/game-core';
import type { EdgeGlowRenderer } from '@rotp/game-core';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import { applyGlowViewport } from './apply-glow-viewport';
import { edgeGlowFade } from './edge-glow-fade';
import { syncFxCanvasSize } from './sync-fx-canvas-size';
import { GLOW_MIN_FRAME_MS } from './useEdgeGlowLoop.constants';
import type { EdgeGlowLoopParams, FadeState } from './useEdgeGlowLoop.type';
import type { GlowSource } from './picture-source.type';

const initialFade = (): FadeState => ({ prevBlackLeft: -1, prevBlackRight: -1, prevBlackBottom: -1, prevBlackTop: -1, fadeOpacity: 1.0, fadeTarget: 1.0, lastTime: 0 });

const usePictureGlowLoop = (params: EdgeGlowLoopParams, source: GlowSource): void => {
  const { status, canvasKey, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize } = params;
  const fadeRef = useRef<FadeState>(initialFade());

  useCanvasOverlayLoop<EdgeGlowRenderer>({
    status,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef,
    rendererRef: glowRendererRef,
    setup: () => { fadeRef.current = initialFade(); },
    createRenderer: (fxCanvas) => createEdgeGlowRenderer(fxCanvas),
    onFrame: ({ renderer, gameCanvas, fxCanvas, time }) => {
      const fade = fadeRef.current;
      const resized = gameCanvas.width !== fxCanvas.width || gameCanvas.height !== fxCanvas.height;
      if (!resized && time - fade.lastTime < GLOW_MIN_FRAME_MS) return;
      const dt = fade.lastTime > 0 ? (time - fade.lastTime) / 1000 : 0;
      fade.lastTime = time;
      syncFxCanvasSize(gameCanvas, fxCanvas, setBufSize);

      const vp = source.viewport();
      applyGlowViewport(renderer, vp, edgeEffectRef.current, fade);

      edgeGlowFade.stepFadeOpacity(fade, dt);
      renderer.setEffectOpacity(fade.fadeOpacity);

      const cleanFrameWithoutHud = vp?.isGameplay && renderer.isEnabled() ? source.cleanFrame() : null;
      renderer.render(gameCanvas, time, cleanFrameWithoutHud);

      source.drawn(fxCanvas);
    },
  });
};

export { usePictureGlowLoop };
