/* @layer bridge-wasm @kind logic */
import { bakeSky } from './bake-sky';
import { drawCasts } from './draw-casts';
import type { FrameFlash } from './frame-light.type';
import { FLASH_SOFTNESS } from './renderer.constants';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';
import { skyLight } from './sky-light';

const drawFlash = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], { direction, elevation }: FrameFlash): void => {
  const light = skyLight({ direction, elevation, softness: FLASH_SOFTNESS });
  for (const { slot } of shown) bakeSky(renderer, slot, light, 'flash');
  drawCasts(renderer, frame, shown, { light: { flat: light.flat, share: 1, lamp: null }, into: 'flashCasts' });
};

export { drawFlash };
