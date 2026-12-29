/* @layer renderer-app @kind hook */
import { useRef } from 'react';
import type { EdgeGlowRenderer, ShadowCastingProject, ShadowRenderer } from '@rotp/game-core';
import { usePictureGlowLoop } from '@app/views/GameLayer/behavior/usePictureGlowLoop';
import { usePictureShadowLoop } from '@app/views/GameLayer/behavior/usePictureShadowLoop';
import { CANVAS_KEY, FEED_GLOW_SOURCE, FEED_SHADOW_SOURCE } from '../GameRoute.constants';
import type { PictureEffects, PictureEffectsParams } from '../GameRoute.type';

const usePictureEffects = ({ canvasRef, status, picture, setBufSize }: PictureEffectsParams): PictureEffects => {
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const shadowCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowRendererRef = useRef<EdgeGlowRenderer | null>(null);
  const shadowRendererRef = useRef<ShadowRenderer | null>(null);
  const shadowProjectRef = useRef<ShadowCastingProject | null>(null);
  const shadowCastingRef = useRef(false);
  shadowCastingRef.current = picture?.shadowCasting ?? false;
  const edgeEffectRef = useRef(false);
  edgeEffectRef.current = picture?.edgeEffect ?? false;

  usePictureGlowLoop({ status, canvasKey: CANVAS_KEY, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize }, FEED_GLOW_SOURCE);
  usePictureShadowLoop(
    { status, canvasKey: CANVAS_KEY, canvasRef, shadowCanvasRef, shadowRendererRef, shadowProjectRef, shadowCastingRef },
    FEED_SHADOW_SOURCE,
  );

  return { fxCanvasRef, shadowCanvasRef };
};

export { usePictureEffects };
