/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { createEdgeGlowRenderer } from '@rotp/game-core';
import type { EdgeGlowRenderer } from '@rotp/game-core';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import { deathMagicFrame } from './death-magic-frame';
import { applyGlowViewport } from './apply-glow-viewport';
import { edgeGlowFade } from './edge-glow-fade';
import { showFlightZoom } from './show-flight-zoom';
import { syncFxCanvasSize } from './sync-fx-canvas-size';
import { picturePull } from './picture-pull';
import { GLOW_MIN_FRAME_MS, PULLED_MS } from './useEdgeGlowLoop.constants';
import type { EdgeGlowLoopParams, FadeState, GlowFrame } from './useEdgeGlowLoop.type';
import type { GlowSource } from './picture-source.type';

const initialFade = (): FadeState => ({ prevBlackLeft: -1, prevBlackRight: -1, prevBlackBottom: -1, prevBlackTop: -1, fadeOpacity: 1.0, fadeTarget: 1.0, lastTime: 0 });

const usePictureGlowLoop = (params: EdgeGlowLoopParams, source: GlowSource): void => {
  const { status, canvasKey, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize } = params;
  const deathClock = useRef({ enteredAt: 0, step: -1, roseAt: 0 });
  const fadeRef = useRef<FadeState>(initialFade());

  const paint = ({ renderer, gameCanvas, fxCanvas, time }: GlowFrame): void => {
    const fade = fadeRef.current;
    const dt = fade.lastTime > 0 ? (time - fade.lastTime) / 1000 : 0;
    fade.lastTime = time;
    syncFxCanvasSize(gameCanvas, fxCanvas, setBufSize);
    showFlightZoom(fxCanvas);

    const vp = source.viewport();
    applyGlowViewport(renderer, vp, edgeEffectRef.current && useGameUIStore.getState().mode !== 'game_over', fade);

    edgeGlowFade.stepFadeOpacity(fade, dt);
    renderer.setEffectOpacity(fade.fadeOpacity);

    const cleanFrameWithoutHud = vp?.isGameplay && renderer.isEnabled() ? source.cleanFrame() : null;
    const death = source.isPulled ? deathMagicFrame(vp, deathClock.current, time) : null;
    renderer.render(gameCanvas, time, cleanFrameWithoutHud, death);

    source.drawn(fxCanvas);
  };

  useCanvasOverlayLoop<EdgeGlowRenderer>({
    status,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef,
    rendererRef: glowRendererRef,
    setup: () => {
      fadeRef.current = initialFade();
      deathClock.current.step = -1;
      return () => { if (source.isPulled) picturePull.paint = null; };
    },
    createRenderer: (fxCanvas) => createEdgeGlowRenderer(fxCanvas),
    onFrame: (frame) => {
      const { gameCanvas, fxCanvas, time } = frame;
      if (source.isPulled) picturePull.paint = (now) => paint({ ...frame, time: now });
      const isResized = gameCanvas.width !== fxCanvas.width || gameCanvas.height !== fxCanvas.height;
      if (source.isPulled && time - picturePull.asked < PULLED_MS) return;
      if (isResized || time - fadeRef.current.lastTime >= GLOW_MIN_FRAME_MS) paint(frame);
    },
  });
};

export { usePictureGlowLoop };
