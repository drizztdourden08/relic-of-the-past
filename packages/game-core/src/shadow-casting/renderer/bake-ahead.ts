/* @layer bridge-wasm @kind logic */
import { bakeLamps } from './bake-lamps';
import { bakeSky } from './bake-sky';
import type { Renderer } from './renderer-state.type';
import type { SunLight } from './renderer.type';

const bakeAhead = (renderer: Renderer, sun: SunLight, hour: number): void => {
  const slot = renderer.slots.find(({ scene }) => scene !== null && scene === renderer.ahead);
  if (slot && !bakeSky(renderer, slot, sun, { into: 'light', isAhead: true })) bakeLamps(renderer, slot, hour);
};

export { bakeAhead };
