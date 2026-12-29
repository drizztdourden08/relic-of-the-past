/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { GameSettings } from '@rotp/features';
import { createRibbonRenderer, getModule, readPathHud, viewOrigin, wasmGetFramesRun, wasmGetViewportInfo } from '@rotp/game-core';
import { GAME_FRAMES, HUD_FRAMES, LONGEST_STEP, PERCENT, createPathGuide, ribbonColours } from '@app/path-guide';
import type { PathRibbonProps } from '../PathRibbon.type';
import { createLayerWatch } from './create-layer-watch';
import { fitRibbonCanvas } from './fit-ribbon-canvas';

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
    const layers = createLayerWatch(renderer);
    let before = wasmGetFramesRun();
    let clock = 0;
    let frames = 0;
    let request = 0;

    const draw = (): void => {
      request = requestAnimationFrame(draw);
      const played = wasmGetFramesRun();
      const seconds = Math.max(0, Math.min(LONGEST_STEP, (played - before) / GAME_FRAMES));
      before = played;
      clock += seconds;
      const viewport = wasmGetViewportInfo();
      if (!viewport) return;
      const { size: shown, settings: chosen, moves: isMoving } = latest.current;
      const { ways, light } = guide.frame({ viewport, seconds, hidden: chosen.pathHidden });
      const { viewLeft: left, viewTop: top } = viewOrigin(viewport);
      const hasLayers = layers.look(ways.length > 0);
      const hud = ways.length > 0 && !hasLayers && frames % HUD_FRAMES === 0 ? readPathHud(core) : null;
      frames += 1;
      if (hud) renderer.setHud(hud);
      fitRibbonCanvas(canvas, pathLook, viewport, shown);
      renderer.draw({
        view: { left, top, width: viewport.snesWidth, height: viewport.snesHeight },
        black: { left: viewport.blackLeft, top: viewport.blackTop, right: viewport.blackRight, bottom: viewport.blackBottom },
        hudAt: { x: left + viewport.extraLeftRight, y: top + viewport.extraTopBottom },
        ways, light, seconds: clock, colours: ribbonColours(chosen), strength: chosen.pathStrength / PERCENT, moves: isMoving,
      });
    };
    request = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(request);
      guide.stop();
      layers.stop();
      renderer.dispose();
    };
  }, [canvasRef, pathLook]);
};

export { usePathRibbon };
