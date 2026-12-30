/* @layer bridge-wasm @kind logic */
import type { ShadowPicks } from './frame-light.type';
import { SHADOW_FADE_MS } from './renderer.constants';

const fadeStep = (picks: ShadowPicks, time: number): number => {
  const step = Math.min(SHADOW_FADE_MS, Math.max(0, time - picks.lastTime)) / SHADOW_FADE_MS;
  picks.lastTime = time;
  return step;
};

export { fadeStep };
