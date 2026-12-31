/* @layer test @kind helper */
// Trial for plans/fluid-world.html: the game's own walk over an area border beside the fluid one, from the same
// moment, compared byte by byte. A throwaway test calls it with the path of a built core.
import { SNES_BUTTON_BITS } from '@rotp/game-data';
import { AREA, inPlay, lateCore, memoryOf, standAt } from './trial-core';
import type { Core } from '../story-events/core-harness/core';
import type { Spot } from './trial-core';

const PLAYER_X = 0x22;
const PLAYER_Y = 0x20;
const FRAME_COUNTER = 0x1a;
const RANDOM = 0xfa1;
const LONGEST = 400;

type Border = { name: string; from: Spot; button: 'Right' | 'Left' | 'Down'; axis: number; past: number };

// `past` is the world position just beyond the border, where the fluid crossing is decided.
const BORDERS: readonly Border[] = [
  { name: '2c to 2d', from: { area: 0x2c, x: 482, y: 384 }, button: 'Right', axis: PLAYER_X, past: 2559 },
  { name: '2d to 2c', from: { area: 0x2d, x: 10, y: 384 }, button: 'Left', axis: PLAYER_X, past: 2545 },
  { name: '13 to 14', from: { area: 0x13, x: 484, y: 352 }, button: 'Right', axis: PLAYER_X, past: 2047 },
  { name: '15 to 1d', from: { area: 0x15, x: 136, y: 476 }, button: 'Down', axis: PLAYER_Y, past: 1527 },
];

const framesUntil = (core: Core, wanted: boolean, mask: number): number => {
  let frames = 0;
  while (inPlay(core) !== wanted && frames < LONGEST) {
    core.frames(1, mask);
    frames += 1;
  }
  return frames;
};

const compare = (original: Core, fluid: Core, { name, from, button, axis, past }: Border): string => {
  const mask = 1 << SNES_BUTTON_BITS[button];
  original.call('WasmFluidSet', 0);
  standAt(original, from);
  const start = original.saveStateBytes(1);
  const walked = framesUntil(original, false, mask);
  const shown = framesUntil(original, true, 0);

  fluid.loadStateBytes(start);
  fluid.call('WasmFluidSet', 1);
  for (let i = 1; i < walked; i += 1) fluid.call('WasmFluidFrame', mask);
  fluid.set16(axis, past);
  fluid.call('WasmFluidFrame', mask);
  const hidden = fluid.call('WasmFluidCross');

  const before = memoryOf(original);
  const after = memoryOf(fluid);
  const different = [...before.keys()].filter((i) => before[i] !== after[i]).map((i) => i.toString(16));
  const same = [AREA, FRAME_COUNTER, RANDOM].every((address) => before[address] === after[address]);
  return `${name}: ${shown} frames shown, ${hidden} hidden, area, clock and random number equal: ${same}, bytes that differ: ${different.join(' ')}`;
};

const sameChange = async (wasmJs: string): Promise<string[]> => {
  const original = await lateCore(wasmJs, 'original');
  const fluid = await lateCore(wasmJs, 'fluid');
  return BORDERS.map((border) => compare(original, fluid, border));
};

export { sameChange };
