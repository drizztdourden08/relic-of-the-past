/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { createLitCover, oldGivesWay } from '@rotp/game-core';
import type { LitCover } from '@rotp/game-core';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import type { LitCoverParams } from './useLitCover.type';

const useLitCover = (params: LitCoverParams): void => {
  const { status, canvasKey, isWanted, canvasRef, coverCanvasRef, fxCanvasRef, groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, shadowCanvasRef, snowfallCanvasRef, weatherCanvasRef } = params;
  const coverRef = useRef<LitCover | null>(null);

  useCanvasOverlayLoop<LitCover>({
    status,
    isWanted,
    isLast: true,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: coverCanvasRef,
    rendererRef: coverRef,
    createRenderer: createLitCover,
    onFrame: ({ renderer: cover, fxCanvas }) => {
      fxCanvas.hidden = !cover.draw();
      if (oldGivesWay()) return;
      const drawn = [groundCanvasRef, holesCanvasRef, seasonCanvasRef, snowCanvasRef, waterCanvasRef, shadowCanvasRef, snowfallCanvasRef, weatherCanvasRef, coverCanvasRef]
        .map(({ current }) => current).filter((canvas) => canvas !== null).filter(({ hidden, width }) => !hidden && width > 0);
      const base = fxCanvasRef.current;
      cover.keep(base && drawn.length > 0 ? [...drawn.slice(0, 1), base, ...drawn] : [], shadowCanvasRef.current?.hidden === false);
    },
  });
};

export { useLitCover };
