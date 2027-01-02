/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { bakeAhead } from './bake-ahead';
import { bakeLamps } from './bake-lamps';
import { bakeSeam } from './bake-seam';
import { bakeSky } from './bake-sky';
import { doorInputs } from './door-inputs';
import { drawAir } from './draw-air';
import { drawBlade } from './draw-blade';
import { drawCasts } from './draw-casts';
import { drawDust } from './draw-dust';
import { drawFlash } from './draw-flash';
import { drawFires } from './draw-fires';
import { drawGlow } from './draw-glow';
import { drawGround } from './draw-ground';
import { drawLive } from './draw-live';
import { drawPicture } from './draw-picture';
import { drawSky } from './draw-sky';
import { drawTints } from './draw-tints';
import { drawWindows } from './draw-windows';
import { followJoined } from './joined-slot';
import type { Renderer } from './renderer-state.type';
import type { LightFrame, ShownPlace, SunLight } from './renderer.type';
import { skyLight } from './sky-light';

const bakePlaces = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], sun: SunLight): void => {
  const isBaked = shown.map(({ slot }) => {
    bakeLamps(renderer, slot, frame.clock.hour);
    return bakeSky(renderer, slot, sun, { into: 'light' });
  });
  if (!isBaked.includes(true)) bakeAhead(renderer, sun, frame.clock.hour);
  for (const part of shown) bakeSeam(renderer, part, shown);
};

const drawOutside = (renderer: Renderer, frame: LightFrame, shown: readonly ShownPlace[], mood: ShadowMood): void => {
  const sun = skyLight(mood.sun), inputs = doorInputs(renderer, frame, shown.filter(({ isGone }) => !isGone));
  const hasGround = drawGround(renderer, inputs);
  if (renderer.isJoined) followJoined(renderer, renderer.joined, frame, sun);
  else bakePlaces(renderer, frame, shown, sun);
  const hasSky = drawSky(renderer, inputs);
  const flash = renderer.doors.sky.map((pass) => pass.flash?.(inputs) ?? null).find((found) => found !== null) ?? null;
  const light = { flat: sun.flat, share: 1, lamp: null };
  drawCasts(renderer, frame, shown, { light, isFlash: false });
  drawTints(renderer, frame, shown, light);
  if (flash) drawFlash(renderer, frame, shown, flash);
  drawLive(renderer, frame, shown);
  drawPicture(renderer, frame, shown, { sun, mood, hasGround, hasSky, flash });
  drawWindows(renderer, frame, shown, sun);
  for (const part of shown) drawFires(renderer, frame, part);
  drawGlow(renderer, inputs, frame.glows);
  drawBlade(renderer, frame);
  for (const part of shown) drawDust(renderer, frame, { part, mood });
  drawAir(renderer, inputs);
};

export { drawOutside };
