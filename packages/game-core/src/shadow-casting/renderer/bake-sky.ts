/* @layer bridge-wasm @kind logic */
import { BAND_PX } from './joined-slot';
import type { Renderer } from './renderer-state.type';
import type { SceneSlot, SkyBake, SunLight } from './renderer.type';
import { runSky } from './run-sky';

const bandOf = ({ pending }: SceneSlot['baked'], key: string, { into, isAhead = false }: SkyBake, height: number): { top: number; bottom: number } => {
  const top = into === 'light' && pending?.key === key ? pending.top : 0;
  return { top, bottom: isAhead ? Math.min(top + BAND_PX, height) : height };
};

const bakeSky = (renderer: Renderer, slot: SceneSlot, sun: SunLight, wish: SkyBake): boolean => {
  const key = [...sun.flat, sun.softness, renderer.quality].join(), { baked } = slot, { into } = wish;
  if (!slot.scene || baked[into] === key) return false;
  const { width, height } = slot.scene, { top, bottom } = bandOf(baked, key, wish, height);
  runSky(renderer, slot, sun, { into, ...(top === 0 && bottom === height ? {} : { part: { left: 0, top, right: width, bottom } }) });
  const isLeft = into === 'light' && bottom < height;
  if (into === 'light') baked.pending = isLeft ? { key, top: bottom } : null;
  baked[into] = isLeft ? '' : key;
  return true;
};

export { bakeSky };
