/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const castleRooms: readonly number[] = [80, 1];

const routes = [
  [185, 248, 58, 0, 169], [169, 248, 452, 1, 185],
  [185, 48, 120, 2, 184], [184, 460, 120, 3, 185],
  [80, 456, 120, 3, 1], [1, 32, 120, 2, 80],
].map(([source = 0, x = 0, y = 0, facing = 0, destination = 0]) => ({ source, x, y, facing, destination }));

const standAtDoor = async ({ source, x, y, facing }: (typeof routes)[number]): Promise<Core> => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'indoor-door'), isCastle = castleRooms.includes(source);
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', source, isCastle ? 4 : 8, x, y, facing, 3)).toBe(0);
  if (isCastle) {
    core.set8(0xee, 1);
    core.set8(0x476, 1);
  }
  core.call('WasmFluidSet', 4);
  core.call('WasmFluidFrame', 0);
  return core;
};

const walker = (core: Core, facing: number) => {
  const axis = facing < 2 ? 0x20 : 0x22, direction = facing % 2 === 0 ? -1 : 1;
  const step = (pad: number): number => {
    const before = core.get16(axis);
    core.call('WasmFluidFrame', pad);
    const moved = (core.get16(axis) - before) * direction;
    expect(Math.abs(moved), 'single-frame displacement').toBeLessThanOrEqual(3);
    return moved === 0 ? 0 : moved;
  };
  const leave = (pad: number, room: number, most: number): number[] => {
    const steps: number[] = [];
    while (steps.length < most && core.get16(0xa0) === room) steps.push(step(pad));
    return steps;
  };
  return { leave, steps: (pad: number, frames: number): number[] => Array.from({ length: frames }, () => step(pad)) };
};

test.skipIf(!assetBlobPath()).each(routes)('room $source door at ($x,$y) facing $facing leads to $destination under player control', { tags: ['standard'] }, async (route) => {
  const { source, facing, destination } = route, core = await standAtDoor(route), { leave, steps } = walker(core, facing);
  const forward = 16 << facing, backward = 16 << (facing ^ 1), still = Array.from({ length: 8 }, () => 0);
  leave(forward, source, 80);
  expect(core.get16(0xa0)).toBe(destination);
  expect(steps(0, 8)).toEqual(still);
  expect(Math.min(...steps(forward, 8))).toBeGreaterThanOrEqual(1);
  expect(steps(0, 8)).toEqual(still);
  expect(Math.max(...leave(backward, destination, 32))).toBeLessThanOrEqual(0);
  expect(core.get16(0xa0), 'returned through the same door').toBe(source);
  expect(steps(0, 8)).toEqual(still);
  steps(backward, 90);
  expect(core.get16(0xa0)).toBe(source);
});

test.skipIf(!assetBlobPath())('can stop and back out at a doorway between two halves of one room', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'room-halves');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 201, 8, 120, 300, 0, 3)).toBe(0);
  core.call('WasmFluidSet', 4);
  core.call('WasmFluidFrame', 0);
  const original = core.get8(0xaa);
  for (let i = 0; i < 80 && core.get8(0xaa) === original; i += 1) core.call('WasmFluidFrame', 16);
  expect(core.get8(0xaa)).not.toBe(original);
  const door = core.get16(0x20);
  for (let i = 0; i < 10; i += 1) core.call('WasmFluidFrame', 0);
  expect(core.get16(0x20)).toBe(door);
  for (let i = 0; i < 30; i += 1) core.call('WasmFluidFrame', 32);
  expect(core.get8(0xaa)).toBe(original);
  expect(core.get16(0xa0)).toBe(201);
  expect(core.get16(0x20)).toBeGreaterThan(door);
});
