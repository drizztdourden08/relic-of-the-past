/* @layer bridge-wasm @kind logic */
import { MOST_PICTURE_BYTES, PIXEL } from './places.constants';
import type { Left, Rect, TrueCore } from './places.type';

const lendUnder = (core: TrueCore, { sleeper: { core: second, pixels }, from }: Left, { width, height }: Rect): void => {
  if (from.width !== width || from.height !== height) return;
  const size = width * height * PIXEL, toAt = pixels + MOST_PICTURE_BYTES, at = core.call('WasmFluidUnder', width, height);
  second.bytes().copyWithin(toAt, at, at + size);
  second.call('WasmFluidSleepUnder', toAt);
};

export { lendUnder };
