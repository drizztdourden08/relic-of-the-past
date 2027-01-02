/* @layer bridge-wasm @kind logic */
import { LIST_CHANNELS, MOST_BODIES, NOT_SUNK, NOT_THERE } from './snow-paint.constants';
import type { SnowScene } from './snow-paint.type';

const bodyList = ({ feet, sinks, toppings, top }: SnowScene): Float32Array => {
  const list = new Float32Array(MOST_BODIES * LIST_CHANNELS).fill(NOT_THERE);
  for (const [at, foot] of feet.slice(0, MOST_BODIES - 1).entries()) list.set([foot - top, (sinks[at] ?? NOT_SUNK) - top, ...(toppings[at] ?? [])], (at + 1) * LIST_CHANNELS);
  return list;
};

export { bodyList };
