/* @layer bridge-wasm @kind logic */
import { MOST_FRAMES, PIXEL } from './places.constants';
import type { PictureNow, Sleeper } from './places.type';

const paintSleeper = (sleeper: Sleeper, { rect, viewX, viewY, frame }: PictureNow, { x, y, flags }: { x: number; y: number; flags: number }): void => {
  const frames = Math.min(MOST_FRAMES, Math.max(0, frame - sleeper.frame));
  sleeper.frame = frame;
  sleeper.core.call('WasmFluidSleepFrame', viewX - x, viewY - y, frames, sleeper.pixels, rect.width * PIXEL, flags);
};

export { paintSleeper };
