/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { GameSettings, PathLook } from '@rotp/features';
import { buildRibbonMesh, createRibbonRenderer } from '@rotp/game-core';
import { PERCENT, SECOND_MS, ribbonColours } from '@app/path-guide';
import { NO_BLACK, NO_HUD_AT, PREVIEW_LINE, PREVIEW_PIXELS, PREVIEW_SIZE, PREVIEW_START } from '../PathLookControl.constants';

const usePathPreview = (canvasRef: RefObject<HTMLCanvasElement | null>, look: PathLook, settings: GameSettings, moves: boolean): void => {
  const latest = useRef({ settings, moves });
  latest.current = { settings, moves };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    canvas.width = PREVIEW_SIZE.width * PREVIEW_PIXELS[look];
    canvas.height = PREVIEW_SIZE.height * PREVIEW_PIXELS[look];
    const renderer = createRibbonRenderer(canvas, look);
    if (!renderer) return undefined;
    const last = PREVIEW_LINE.at(-1);
    const mesh = buildRibbonMesh(PREVIEW_LINE, last ? [{ ...last, isQuiet: true }] : []);
    const view = { left: 0, top: 0, ...PREVIEW_SIZE };
    const ways = [{ mesh, from: PREVIEW_START, grown: mesh.total * 2, fade: 1 }];
    let request = 0;
    const draw = (now: number): void => {
      request = requestAnimationFrame(draw);
      const { settings: chosen, moves: isMoving } = latest.current;
      renderer.draw({
        view, black: NO_BLACK, hudAt: NO_HUD_AT, ways, seconds: now / SECOND_MS,
        colours: ribbonColours(chosen), strength: chosen.pathStrength / PERCENT, light: 1, moves: isMoving,
      });
    };
    request = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(request);
      renderer.dispose();
    };
  }, [canvasRef, look]);
};

export { usePathPreview };
