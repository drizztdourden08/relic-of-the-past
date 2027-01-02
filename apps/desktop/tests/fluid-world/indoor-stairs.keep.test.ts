/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const stairs = [[97, 66, 0, 0, 81], [81, 410, 1, 1, 97]] as const;

const isCovered = (core: Core): boolean => {
  const info = core.heap(core.call('WasmFluidInfo'), 44);
  return new DataView(info.buffer, info.byteOffset).getInt32(40, true) !== 0;
};

test.skipIf(!assetBlobPath()).each(stairs)('walking from floor %i at y=%i facing %i on level %i arrives at %i', async (room, y, facing, lower, destination) => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'stairs');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', room, 4, 248, y, facing, 3)).toBe(0);
  core.set8(0xee, lower);
  core.set8(0x476, lower);
  core.call('WasmFluidSet', 8);
  core.call('WasmFluidFrame', 0);
  const screen = (): number[] => {
    const bytes = core.heap(core.call('WasmFluidInfo'), 32);
    const info = new DataView(bytes.buffer, bytes.byteOffset);
    return [core.get16(0x22) - info.getInt32(24, true), core.get16(0x20) - info.getInt32(28, true)];
  };
  let before = screen();
  for (let i = 0; i < 80 && core.get16(0xa0) === room; i += 1) {
    before = screen();
    core.call('WasmFluidFrame', 16 << facing);
  }
  const arrival = screen();
  expect(Math.abs((arrival[0] ?? 0) - (before[0] ?? 0))).toBeLessThanOrEqual(3);
  expect(Math.abs((arrival[1] ?? 0) - (before[1] ?? 0))).toBeLessThanOrEqual(3);
  expect(core.get16(0xa0)).toBe(destination);
  expect(core.get8(0x11)).toBe(0);
  expect(core.call('WasmFluidClimbSize')).toBe(0);
  const at = core.get16(0x20);
  for (let i = 0; i < 10; i += 1) core.call('WasmFluidFrame', 0);
  expect(core.get16(0x20)).toBe(at);
  const moveAway = destination === 81 ? 16 : 32;
  for (let i = 0; i < 10; i += 1) core.call('WasmFluidFrame', moveAway);
  expect(Math.abs(core.get16(0x20) - at)).toBeGreaterThan(0);
});

test.skipIf(!assetBlobPath())('a spiral stair shows his steps through the wall and hands him back below it', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'spiral');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 1, 4, 248, 104, 0, 3)).toBe(0);
  core.set8(0xee, 1);
  core.set8(0x476, 1);
  core.call('WasmFluidSet', 8);
  core.call('WasmFluidFrame', 0);
  for (let i = 0; i < 80 && core.get16(0xa0) === 1; i += 1) core.call('WasmFluidFrame', 16);
  expect(core.get16(0xa0)).toBe(114);
  expect(core.call('WasmFluidClimbSize')).toBeGreaterThan(0);
  const landing = core.get16(0x20);
  for (let i = 0; i < 80; i += 1) core.call('WasmFluidFrame', 16);
  expect(core.get16(0xa0), 'the held direction does not lead him back up').toBe(114);
  expect(core.get16(0x20)).toBe(landing);
  for (let i = 0; i < 10; i += 1) core.call('WasmFluidFrame', 32);
  expect(core.get16(0x20)).toBeGreaterThan(landing);
});

test.skipIf(!assetBlobPath())('a fall loads between two pictures and lands from the ceiling as the game lands him', async () => {
  const path = join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js');
  const [original, fluid] = await Promise.all([Core.load(path, 'native-fall'), Core.load(path, 'fluid-fall')]);
  for (const core of [original, fluid]) {
    core.loadFixture('test-dam-lever');
    core.frames(90);
    core.call('WasmFluidSet', core === fluid ? 8 : 0);
    core.call('WasmFluidFrame', 0);
    core.set8(0x11, 7);
    core.set8(0xb0, 0);
  }
  for (let frame = 0; frame < 600 && original.get8(0x11) !== 0; frame += 1) original.call('WasmFluidFrame', 0);
  fluid.call('WasmFluidFrame', 0);
  expect([fluid.get16(0x22), fluid.get16(0x20), fluid.get16(0xa0), fluid.get8(0x11)]).toEqual([original.get16(0x22), original.get16(0x20), original.get16(0xa0), 0]);
  expect(fluid.call('WasmFluidClimbSize'), 'his fall is kept for the pictures').toBeGreaterThan(0);
  expect(isCovered(fluid)).toBe(true);
});

test.skipIf(!assetBlobPath())('opens the overworld around Link behind the Dam exit while he already has his control', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'building-door');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 267, 78, 248, 452, 1, 3)).toBe(0);
  core.call('WasmFluidSet', 2);
  core.call('WasmFluidFrame', 0);
  for (let frame = 0; frame < 100 && core.get8(0x10) !== 9; frame += 1) core.call('WasmFluidFrame', 32);
  expect(core.get8(0x10)).toBe(9);
  expect(core.get8(0x8a)).toBe(59);
  expect(isCovered(core)).toBe(true);
  const y = core.get16(0x20);
  for (let frame = 0; frame < 10; frame += 1) core.call('WasmFluidFrame', 0);
  expect(core.get16(0x20)).toBe(y);
});

test.skipIf(!assetBlobPath())('opens the forest clearing around Link like a doorway', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'special-area');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', 0, 160, 198, 0, 1)).toBe(0);
  core.call('WasmFluidSet', 32);
  core.call('WasmFluidFrame', 0);
  for (let frame = 0; frame < 90 && core.get8(0x8a) !== 128; frame += 1) core.call('WasmFluidFrame', 16);
  expect(core.get8(0x8a)).toBe(128);
  expect(core.get8(0x11)).toBe(0);
  expect(isCovered(core)).toBe(true);
});
