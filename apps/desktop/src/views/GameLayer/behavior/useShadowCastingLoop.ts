/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import { armLightScene, lightSwitches } from '@rotp/game-core';
import { liveSettingsNow } from '@app/game/live-settings';
import { lightPartsNow } from '@app/game/picture-parts';
import { effectsRest } from '@app/game/picture-swap';
import { loadLightProject } from '@app/light-project';
import { useLightStudioStore } from '@app/stores/light-studio-store';
import { createLitPicture } from './create-lit-picture';
import { drawLitPicture } from './draw-lit-picture';
import { keepPace } from './keep-pace';
import { litRecord } from './lit-record';
import { roomPicture } from './room-picture';
import { tellDayClock } from './tell-day-clock';
import { useCanvasOverlayLoop } from './useCanvasOverlayLoop';
import { FIRST_PATIENCE, PICTURE_STEPS } from './useShadowCastingLoop.constants';
import type { LitPace, LitPicture, LitRecord, ShadowLoopParams } from './useShadowCastingLoop.type';

const mayDraw = (pace: LitPace, time: number): boolean => {
  if (liveSettingsNow()?.vanillaSafe === true) return false;
  const isResting = pace.step >= PICTURE_STEPS.length;
  if (isResting) keepPace(pace, time);
  return !isResting;
};

const useShadowCastingLoop = (params: ShadowLoopParams): void => {
  const { status, isWanted, canvasKey, canvasRef, pictureNow, plainNow, fxCanvasRef, shadowCanvasRef, roomWaterRef } = params;
  const litRef = useRef<LitPicture | null>(null);
  const armedRef = useRef<LitRecord>('off');
  const paceRef = useRef<LitPace>({ slowFrames: 0, frames: 0, lastTime: 0, step: 0, calmRounds: 0, patience: FIRST_PATIENCE, isTrying: false });

  useCanvasOverlayLoop<LitPicture>({
    status,
    effect: 'light',
    isWanted,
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
        if (armedRef.current !== state) armLightScene('picture', state, litRecord());
        armedRef.current = state;
      };
      if (effectsRest()) {
        arm('off');
        lit.sword.rest();
        lit.fire.rest();
        fxCanvas.hidden = true;
        return;
      }
      const { project } = useLightStudioStore.getState();
      const picture = pictureNow(time);
      const pace = paceRef.current;
      if (!mayDraw(pace, time) || !project || !picture) {
        arm('off');
        lit.sword.rest();
        lit.fire.rest();
        tellDayClock(true);
        lit.live.rest();
        fxCanvas.hidden = true;
        return;
      }
      Object.assign(lightSwitches, lightPartsNow());
      if (armedRef.current === 'off') arm('recordAll');
      const where = drawLitPicture({ lit, project, picture, isClean: picture !== fxCanvasRef.current, roomWater: roomPicture(roomWaterRef.current, plainNow), step: pace.step, time });
      tellDayClock(true, lit.live.hour());
      fxCanvas.hidden = where === 'none';
      lit.fire.after(where);
      arm(where === 'none' ? 'recordAll' : litRecord());
      if (where !== 'none') keepPace(pace, time);
    },
  });
};

export { useShadowCastingLoop };
