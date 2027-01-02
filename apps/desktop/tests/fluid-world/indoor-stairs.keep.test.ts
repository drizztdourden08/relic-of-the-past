/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const stairs = [[97, 66, 0, 0, 81], [81, 410, 1, 1, 97]]
  .map(([room = 0, y = 0, facing = 0, lower = 0, destination = 0]) => ({ room, y, facing, lower, destination }));

const standAtStairs = async ({ room, y, facing, lower }: (typeof stairs)[number]): Promise<Core> => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'stairs');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', room, 4, 248, y, facing, 3)).toBe(0);
  core.set8(0xee, lower);
  core.set8(0x476, lower);
  core.call('WasmFluidSet', 8);
  core.call('WasmFluidFrame', 0);
  return core;
};

const onScreen = (core: Core): { x: number; y: number } => {
  const bytes = core.heap(core.call('WasmFluidInfo'), 32), info = new DataView(bytes.buffer, bytes.byteOffset);
  return { x: core.get16(0x22) - info.getInt32(24, true), y: core.get16(0x20) - info.getInt32(28, true) };
};

const hold = (core: Core, pad: number, frames: number): number => {
  for (let i = 0; i < frames; i += 1) core.call('WasmFluidFrame', pad);
  return core.get16(0x20);
};

const climb = (core: Core, pad: number, room: number): { x: number; y: number } => {
  let before = onScreen(core);
  for (let i = 0; i < 80 && core.get16(0xa0) === room; i += 1) {
    before = onScreen(core);
    hold(core, pad, 1);
  }
  return before;
};

test.skipIf(!assetBlobPath()).each(stairs)('walking from floor $room at y=$y facing $facing on level $lower arrives at $destination', { tags: ['standard'] }, async (stair) => {
  const { room, facing, destination } = stair, core = await standAtStairs(stair), pad = 16 << facing;
  const before = climb(core, pad, room), arrival = onScreen(core);
  expect(Math.abs(arrival.x - before.x)).toBeLessThanOrEqual(3);
  expect(Math.abs(arrival.y - before.y)).toBeLessThanOrEqual(3);
  expect([core.get16(0xa0), core.get8(0x11), core.call('WasmFluidClimbSize')]).toEqual([destination, 0, 0]);
  const at = core.get16(0x20);
  expect(hold(core, 0, 10)).toBe(at);
  expect(hold(core, destination === 81 ? 16 : 32, 10)).not.toBe(at);
});

const isCovered = (core: Core): boolean => {
  const info = core.heap(core.call('WasmFluidInfo'), 44);
  return new DataView(info.buffer, info.byteOffset).getInt32(40, true) !== 0;
};

test.skipIf(!assetBlobPath())('a spiral stair shows his steps through the wall and hands him back below it', { tags: ['standard'] }, async () => {
  const core = await standAtStairs({ room: 1, y: 104, facing: 0, lower: 1, destination: 114 });
  climb(core, 16, 1);
  expect(core.get16(0xa0)).toBe(114);
  expect(core.call('WasmFluidClimbSize')).toBeGreaterThan(0);
  const landing = core.get16(0x20);
  expect(hold(core, 16, 80), 'the held direction does not lead him back up').toBe(landing);
  expect(core.get16(0xa0)).toBe(114);
  expect(hold(core, 32, 10)).toBeGreaterThan(landing);
});

test.skipIf(!assetBlobPath())('a fall loads between two pictures and lands from the ceiling as the game lands him', { tags: ['standard'] }, async () => {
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

test.skipIf(!assetBlobPath())('opens the overworld around Link behind the Dam exit while he already has his control', { tags: ['standard'] }, async () => {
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

test.skipIf(!assetBlobPath())('opens the forest clearing around Link like a doorway', { tags: ['standard'] }, async () => {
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
