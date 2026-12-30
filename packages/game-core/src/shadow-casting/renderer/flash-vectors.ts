/* @layer bridge-wasm @kind logic */
import { colorOf } from './color-of';
import { DEGREES } from './renderer.constants';
import type { FrameFlash } from './frame-light.type';

const flashVectors = (flash: FrameFlash | null): Record<string, readonly number[]> => {
  if (!flash) return { u_flash: [0, 0, 0], u_flashWay: [0, 0, 1] };
  const around = flash.direction * DEGREES, up = flash.elevation * DEGREES;
  return { u_flash: colorOf(flash.color, flash.strength), u_flashWay: [Math.cos(around) * Math.cos(up), Math.sin(around) * Math.cos(up), Math.sin(up)] };
};

export { flashVectors };
