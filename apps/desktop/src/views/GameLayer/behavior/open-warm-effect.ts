/* @layer renderer-components @kind logic */
import { buildInBackground, forgetBuilds } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { EFFECT_WORDS, MS_PER_SECOND } from './effect-arrival.constants';
import { EFFECT_MAKERS } from './effect-warmup.constants';
import type { WarmEffect } from './effect-warmup.type';
import type { EffectName } from './useCanvasOverlayLoop.type';

const openWarmEffect = (effect: EffectName): WarmEffect => {
  const canvas = document.createElement('canvas'), from = performance.now();
  buildInBackground(canvas);
  const renderer = EFFECT_MAKERS[effect](canvas);
  return {
    canvas,
    close: () => {
      forgetBuilds(canvas);
      renderer?.dispose();
      canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
      log.app(`[Picture] ${EFFECT_WORDS[effect]}: prepared in the menus, ${((performance.now() - from) / MS_PER_SECOND).toFixed(1)} s`);
    },
  };
};

export { openWarmEffect };
