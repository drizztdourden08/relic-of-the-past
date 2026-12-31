/* @layer bridge-wasm @kind logic */
import type { Renderer } from './renderer-state.type';
import type { SceneSlot, SunLight } from './renderer.type';
import { runSky } from './run-sky';

const bakeSky = (renderer: Renderer, slot: SceneSlot, sun: SunLight, into: 'light' | 'flash'): boolean => {
  const key = [...sun.flat, sun.softness, renderer.quality].join();
  if (!slot.scene || slot.baked[into] === key) return false;
  runSky(renderer, slot, sun, { into });
  slot.baked[into] = key;
  return true;
};

export { bakeSky };
