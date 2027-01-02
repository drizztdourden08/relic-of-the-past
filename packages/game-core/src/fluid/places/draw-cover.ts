/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { copyPart } from './copy-part';
import { handOverClimb } from './hand-over-climb';
import { lendUnder } from './lend-under';
import { liveSource } from './live-source';
import { paintSleeper } from './paint-sleeper';
import { PIXEL } from './places.constants';
import type { Left, PictureNow, TrueCore } from './places.type';

const drawCover = (core: TrueCore, picture: PictureNow, cover: Left, flags: number): void => {
  const { rect } = picture, { sleeper, from } = cover, x = rect.x - from.x, y = rect.y - from.y;
  handOverClimb(core, sleeper.core);
  lendUnder(core, cover, rect);
  paintSleeper(sleeper, picture, { x, y, flags });
  const toAt = core.call('WasmFluidCover', rect.width, rect.height);
  copyPart({ from: liveSource(sleeper.core, sleeper.pixels, rect).pixels, fromRect: rect, to: core.bytes(), toAt, toRect: rect, part: rect, unit: PIXEL });
  fluidNow.old = { shift: [x, y], plain: toAt };
};

export { drawCover };
