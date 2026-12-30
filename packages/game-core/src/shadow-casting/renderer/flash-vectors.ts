/* @layer bridge-wasm @kind logic */
import { colorOf } from './color-of';
import type { FrameFlash } from './frame-light.type';
import { skyLight } from './sky-light';

const flashVectors = (flash: FrameFlash | null): Record<string, readonly number[]> =>
  flash
    ? { u_flash: colorOf(flash.color, flash.strength), u_flashWay: skyLight({ ...flash, softness: 0 }).vector }
    : { u_flash: [0, 0, 0], u_flashWay: [0, 0, 1] };

export { flashVectors };
