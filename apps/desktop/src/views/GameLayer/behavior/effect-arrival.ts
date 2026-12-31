/* @layer renderer-components @kind logic */
import { buildInBackground, buildRecordOf, buildStateOf, stepBuilds } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { ARRIVAL_MS, EFFECT_WORDS, MS_PER_SECOND } from './effect-arrival.constants';
import { tellEffectOff } from './tell-effect-off';
import type { EffectArrival, EffectName } from './useCanvasOverlayLoop.type';

const seconds = (ms: number): string => `${(ms / MS_PER_SECOND).toFixed(1)} s`;

const openArrival = (canvas: HTMLCanvasElement): void => {
  buildInBackground(canvas);
  canvas.hidden = true;
};

const watchArrival = (effect: EffectName | undefined, canvas: HTMLCanvasElement): EffectArrival => {
  if (!effect) return () => 'ready';
  const from = performance.now(), word = EFFECT_WORDS[effect];
  let isHere = false;
  log.app(`[Picture] ${word}: building ${buildRecordOf(canvas)?.programs ?? 0} programs`);
  return () => {
    stepBuilds();
    if (isHere) return 'ready';
    const state = buildStateOf(canvas), record = buildRecordOf(canvas);
    if (state === 'failed') tellEffectOff(effect, record);
    if (state !== 'ready') return state;
    isHere = true;
    log.app(`[Picture] ${word}: ready after ${seconds(performance.now() - from)}, slowest program ${seconds(record?.slowestMs ?? 0)}`);
    canvas.animate([{ opacity: 0 }, { opacity: 1 }], ARRIVAL_MS);
    return 'ready';
  };
};

export { openArrival, watchArrival };
