/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const compassRoom = 168;
const loadRoom = async (fluid: number): Promise<Core> => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'compass-shutters');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', compassRoom, 8, 300, 120, 2, 3)).toBe(0);
  core.set8(0xee, 1);
  core.set8(0x476, 1);
  core.call('WasmSetSmoothShutters', 1);
  core.call('WasmFluidSet', fluid);
  core.call('WasmFluidFrame', 0);
  return core;
};

test.skipIf(!assetBlobPath()).each([0, 4])('Compass Room west upper passage stays open in both directions (fluid=%i)', { tags: ['standard'] }, async fluid => {
  const core = await loadRoom(fluid);
  const x = (): number => core.get16(0x22) & 511;
  for (const west of [true, false]) {
    const arrived = (): boolean => west ? x() <= 202 : x() >= 300;
    for (let i = 0; i < 170 && !arrived(); i++) {
      core.call('WasmFluidFrame', west ? 64 : 128);
      expect(core.get8(0x11), 'no shutter animation on an open crossing').not.toBe(5);
    }
    expect(arrived()).toBe(true);
    expect(core.get8(0xa9)).toBe(west ? 0 : 1);
  }
});

const original = [{ name: 'switched off', enabled: 0, vanillaSafe: 0 }, { name: 'Vanilla Safe', enabled: 1, vanillaSafe: 32 }];

test.skipIf(!assetBlobPath()).each(original)('the original pause at the door stays with $name', { tags: ['standard'] }, async ({ enabled, vanillaSafe }) => {
  const core = await loadRoom(0);
  core.call('WasmSetSmoothShutters', enabled);
  core.setGateWord(3, vanillaSafe);
  let paused = 0;
  for (let i = 0; i < 170 && (core.get16(0x22) & 511) > 202; i++) {
    core.call('WasmFluidFrame', 64);
    if (core.get8(0x11) === 5) paused++;
  }
  expect(paused).toBeGreaterThan(8);
});

test.skipIf(!assetBlobPath())('a real Compass Room shutter advances through four closing poses with collision at impact', { tags: ['standard'] }, async () => {
  const core = await loadRoom(0);
  const openDoors = 0x68c, shutterMask = 0x4000, timer = 0x690;
  const frame = (): void => core.frames(1);
  core.set16(openDoors, 0);
  core.set16(0x468, 0);
  core.set16(timer, 7);
  core.set8(0x11, 5);
  frame();
  expect(core.get16(openDoors) & shutterMask).toBe(shutterMask);

  const tilemap = 0x2000 + core.get16(0x19a2);
  const pose = (): string => Array.from({ length: 4 }, (_, row) => core.hash(tilemap + row * 128, 8)).join('');
  const poses = new Set([pose()]);
  core.set16(0x468, 1);
  core.set16(timer, 0);
  core.set8(0x11, 5);
  for (let i = 1; i <= 8; i++) {
    frame();
    poses.add(pose());
    expect(core.get16(openDoors) & shutterMask).toBe(i < 8 ? shutterMask : 0);
  }
  expect(poses.size).toBe(5);
});
