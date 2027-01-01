/* @layer bridge-wasm @kind logic */
import { BAND_PX } from './joined-slot';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot, SunLight } from './renderer.type';
import { runSky } from './run-sky';

const bakeSky = (renderer: Renderer, slot: SceneSlot, sun: SunLight, into: 'light' | 'flash', isAhead = false): boolean => {
  const key = [...sun.flat, sun.softness, renderer.quality].join();
  if (!slot.scene || slot.baked[into] === key) return false;
  const { width, height } = slot.scene, { baked } = slot;
  const top = into === 'light' && baked.pending?.key === key ? baked.pending.top : 0;
  const bottom = isAhead ? Math.min(top + BAND_PX, height) : height;
  const part = top === 0 && bottom === height ? {} : { part: { left: 0, top, right: width, bottom } };
  runSky(renderer, slot, sun, { into, ...part });
  if (into === 'light') {
    baked.pending = bottom < height ? { key, top: bottom } : null;
    if (baked.pending) {
      baked.light = '';
      return true;
    }
  }
  slot.baked[into] = key;
  return true;
};

export { bakeSky };
