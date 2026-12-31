/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../fluid-now';
import { copyPart } from './copy-part';
import { handOverClimb } from './hand-over-climb';
import { lendUnder } from './lend-under';
import { liveSource } from './live-source';
import { paintSleeper } from './paint-sleeper';
import { PIXEL } from './places.constants';
import type { Cover, PictureNow, TrueCore } from './places.type';

const drawCover = (core: TrueCore, picture: PictureNow, cover: Cover, flags: number): void => {
  const { rect } = picture, { sleeper, x, y } = cover;
  handOverClimb(core, sleeper.core);
  lendUnder(core, cover, rect);
  paintSleeper(sleeper, picture, { x, y, flags });
  const toAt = core.call('WasmFluidCover', rect.width, rect.height);
  copyPart({ from: liveSource(sleeper.core, sleeper.pixels, rect).pixels, fromRect: rect, to: core.bytes(), toAt, toRect: rect, part: rect, unit: PIXEL });
  fluidNow.old = { shift: [x, y], plain: toAt, shares: core.call('WasmFluidCoverShares', fluidNow.hasLitCover ? 1 : 0) };
};

export { drawCover };
