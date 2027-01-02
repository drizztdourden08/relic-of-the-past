/* @layer bridge-wasm @kind logic */
import { bakeSky } from './bake-sky';
import { drawCasts } from './draw-casts';
import type { FrameFlash } from './frame-light.type';
import { FLASH_SOFTNESS } from './renderer.constants';
import { lightJoined, seenOf } from './joined-slot';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace } from './renderer.type';
import { skyLight } from './sky-light';

const drawFlash = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], { direction, elevation }: FrameFlash): void => {
  const light = skyLight({ direction, elevation, softness: FLASH_SOFTNESS });
  if (renderer.isJoined) lightJoined(renderer, renderer.joined, light, { seen: seenOf(frame), into: 'flash' });
  else for (const { slot } of shown) bakeSky(renderer, slot, light, { into: 'flash' });
  drawCasts(renderer, frame, shown, { light: { flat: light.flat, share: 1, lamp: null }, isFlash: true });
};

export { drawFlash };
