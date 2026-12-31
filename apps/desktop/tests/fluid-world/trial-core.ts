/* @layer test @kind helper */
import { Core } from '../story-events/core-harness/core';

const WRAM_SIZE = 0x20000;
const MODULE = 0x10;
const SUBMODULE = 0x11;
const AREA = 0x8a;
const FORCE_AND_KEEP = 5;

type Spot = { area: number; x: number; y: number };

// What a late game holds, so that no missing item closes a way: progress, gloves, boots, flippers, pearl, sword, hearts.
const LATE_GAME: readonly (readonly [number, number])[] = [
  [0xf3c5, 3], [0xf354, 2], [0xf355, 1], [0xf356, 1], [0xf357, 1], [0xf359, 2], [0xf36c, 0xa0], [0xf36d, 0xa0], [0xf3cc, 0],
];

const lateCore = async (wasmJs: string, label: string): Promise<Core> => {
  const core = await Core.load(wasmJs, label);
  core.loadFixture('test-projectiles');
  LATE_GAME.forEach(([address, value]) => core.set8(address, value));
  core.frames(2);
  return core;
};

const standAt = (core: Core, { area, x, y }: Spot): void => {
  const code = core.call('WasmDevTeleportOverworld', area, x, y, -1, 1);
  if (code !== 0) throw new Error(`area ${area.toString(16)} refused the spot ${x},${y}: ${code}`);
  core.frames(3);
};

const inPlay = (core: Core): boolean => core.get8(SUBMODULE) === 0 && core.get8(MODULE) === 9;

const memoryOf = (core: Core): Uint8Array => core.heap(core.call('WasmProbeWramPtr'), WRAM_SIZE).slice();

export { AREA, FORCE_AND_KEEP, inPlay, lateCore, memoryOf, standAt };
export type { Spot };
