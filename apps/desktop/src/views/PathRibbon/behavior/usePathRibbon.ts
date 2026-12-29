/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { GameSettings } from '@rotp/features';
import { createRibbonRenderer, getModule, viewOrigin, wasmGetPaused, wasmGetViewportInfo } from '@rotp/game-core';
import type { RibbonLook, ViewportInfo } from '@rotp/game-core';
import { LONGEST_STEP, PERCENT, SECOND_MS, createPathGuide, ribbonColours } from '@app/path-guide';
import type { PathRibbonProps } from '../PathRibbon.type';

const fitCanvas = (canvas: HTMLCanvasElement, look: RibbonLook, viewport: ViewportInfo, size: PathRibbonProps): void => {
  const [width, height] = look === 'pixels'
    ? [viewport.snesWidth, viewport.snesHeight]
    : [Math.round(size.width * devicePixelRatio), Math.round(size.height * devicePixelRatio)];
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
};

const usePathRibbon = (canvasRef: RefObject<HTMLCanvasElement | null>, size: PathRibbonProps, settings: GameSettings, moves: boolean): void => {
  const latest = useRef({ size, settings, moves });
  latest.current = { size, settings, moves };
  const { pathLook } = settings;

  useEffect(() => {
    const canvas = canvasRef.current;
    const core = getModule();
    const renderer = canvas && createRibbonRenderer(canvas, pathLook);
    if (!canvas || !core || !renderer) return undefined;
    const guide = createPathGuide(core, renderer.setCover);
    let before = performance.now();
    let clock = 0;
    let request = 0;

    const draw = (now: number): void => {
      request = requestAnimationFrame(draw);
      const seconds = wasmGetPaused() ? 0 : Math.min(LONGEST_STEP, (now - before) / SECOND_MS);
      before = now;
      clock += seconds;
      const viewport = wasmGetViewportInfo();
      if (!viewport) return;
      const { size: shown, settings: chosen, moves: isMoving } = latest.current;
      const { ways, light } = guide.frame({ viewport, seconds, hidden: chosen.pathHidden });
      const { viewLeft, viewTop } = viewOrigin(viewport);
      fitCanvas(canvas, pathLook, viewport, shown);
      renderer.draw({
        view: { left: viewLeft, top: viewTop, width: viewport.snesWidth, height: viewport.snesHeight },
        ways, light, seconds: clock, colours: ribbonColours(chosen), strength: chosen.pathStrength / PERCENT, moves: isMoving,
      });
    };
    request = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(request);
      guide.stop();
      renderer.dispose();
    };
  }, [canvasRef, pathLook]);
};

export { usePathRibbon };
