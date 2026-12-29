/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { armLightScene } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { loadLightProject } from '@app/light-project';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { createLitPicture } from './create-lit-picture';
import { drawLitPicture } from './draw-lit-picture';
import { keepPace } from './keep-pace';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import { PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitPace, LitPicture, ShadowLoopParams } from './useShadowCastingLoop.type';

const useShadowCastingLoop = (params: ShadowLoopParams): void => {
  const { status, canvasKey, canvasRef, fxCanvasRef, shadowCanvasRef, shadowCastingRef } = params;
  const litRef = useRef<LitPicture | null>(null);
  const armedRef = useRef<'off' | 'record' | 'recordWithoutOvals'>('off');
  const paceRef = useRef<LitPace>({ slowFrames: 0, frames: 0, lastTime: 0, step: 0 });

  useCanvasOverlayLoop<LitPicture>({
    status,
    canvasKey,
    gameCanvasRef: canvasRef,
    fxCanvasRef: shadowCanvasRef,
    rendererRef: litRef,
    setup: () => {
      armedRef.current = 'off';
      void loadLightProject();
    },
    createRenderer: createLitPicture,
    onFrame: ({ renderer: lit, fxCanvas, time }) => {
      const arm = (state: typeof armedRef.current): void => {
        if (armedRef.current !== state) armLightScene(state);
        armedRef.current = state;
      };
      const { project } = useLightStudioStore.getState();
      const picture = fxCanvasRef.current;
      const pace = paceRef.current;
      const isWanted = shadowCastingRef.current && liveSettingsNow()?.vanillaSafe !== true && pace.step < PICTURE_STEPS.length;
      if (!isWanted || !project || !picture) {
        arm('off');
        lit.live.rest();
        fxCanvas.hidden = true;
        return;
      }
      if (armedRef.current === 'off') arm('record');
      const isDrawn = drawLitPicture({ lit, project, picture, canvas: fxCanvas, step: pace.step, time });
      fxCanvas.hidden = !isDrawn;
      arm(isDrawn ? 'recordWithoutOvals' : 'record');
      if (isDrawn) keepPace(pace, time);
    },
  });
};

export { useShadowCastingLoop };
