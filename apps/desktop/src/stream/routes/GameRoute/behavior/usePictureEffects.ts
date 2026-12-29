/* @layer renderer-app @kind hook */
import { useRef } from 'react';
import type { EdgeGlowRenderer } from '@rotp/game-core';
import { usePictureGlowLoop } from '@app/views/GameLayer/behavior/usePictureGlowLoop';
import { CANVAS_KEY, FEED_GLOW_SOURCE } from '../GameRoute.constants';
import type { PictureEffects, PictureEffectsParams } from '../GameRoute.type';

const usePictureEffects = ({ canvasRef, status, picture, setBufSize }: PictureEffectsParams): PictureEffects => {
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const glowRendererRef = useRef<EdgeGlowRenderer | null>(null);
  const edgeEffectRef = useRef(false);
  edgeEffectRef.current = picture?.edgeEffect ?? false;

  usePictureGlowLoop({ status, canvasKey: CANVAS_KEY, canvasRef, fxCanvasRef, glowRendererRef, edgeEffectRef, setBufSize }, FEED_GLOW_SOURCE);

  return { fxCanvasRef };
};

export { usePictureEffects };
