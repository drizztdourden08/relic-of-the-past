/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const routes = [
  [185, 248, 58, 0, 169], [169, 248, 452, 1, 185],
  [185, 48, 120, 2, 184], [184, 460, 120, 3, 185],
  [80, 456, 120, 3, 1], [1, 32, 120, 2, 80],
] as const;

test.skipIf(!assetBlobPath()).each(routes)('room %i door at (%i,%i) facing %i leads to %i under player control', async (source, x, y, facing, destination) => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'indoor-door');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  const castle = source === 80 || source === 1;
  expect(core.call('WasmDevTeleportRoom', source, castle ? 4 : 8, x, y, facing, 3)).toBe(0);
  if (castle) {
    core.set8(0xee, 1);
    core.set8(0x476, 1);
  }
  core.call('WasmFluidSet', 4);
  core.call('WasmFluidFrame', 0);
  const axis = facing < 2 ? 0x20 : 0x22;
  const forward = 16 << facing, backward = 16 << (facing ^ 1);
  const direction = facing === 0 || facing === 2 ? -1 : 1;
  const step = (pad: number): number => {
    const before = core.get16(axis);
    core.call('WasmFluidFrame', pad);
    const moved = (core.get16(axis) - before) * direction;
    expect(Math.abs(moved), 'single-frame displacement').toBeLessThanOrEqual(3);
    return moved === 0 ? 0 : moved;
  };
  for (let i = 0; i < 80 && core.get16(0xa0) === source; i += 1) step(forward);
  expect(core.get16(0xa0)).toBe(destination);
  for (let i = 0; i < 8; i += 1) expect(step(0)).toBe(0);
  for (let i = 0; i < 8; i += 1) expect(step(forward)).toBeGreaterThanOrEqual(1);
  for (let i = 0; i < 8; i += 1) expect(step(0)).toBe(0);
  for (let i = 0; i < 32 && core.get16(0xa0) === destination; i += 1) expect(step(backward)).toBeLessThanOrEqual(0);
  expect(core.get16(0xa0), 'returned through the same door').toBe(source);
  for (let i = 0; i < 8; i += 1) expect(step(0)).toBe(0);
  for (let i = 0; i < 90; i += 1) step(backward);
  expect(core.get16(0xa0)).toBe(source);
});

test.skipIf(!assetBlobPath())('can stop and back out at a doorway between two halves of one room', async () => {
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
