/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { CLOSED_BORDERS } from '@app/game/fluid/fluid-borders.constants';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const view = (core: Core) => {
  const bytes = core.heap(core.call('WasmFluidInfo'), 24);
  const fields = new DataView(bytes.buffer, bytes.byteOffset);
  const x = fields.getInt32(8, true), y = fields.getInt32(12, true);
  return { x, y, right: x + fields.getInt32(16, true), bottom: y + fields.getInt32(20, true) };
};

test.skipIf(!assetBlobPath()).each([0, 85])('keeps the castle out of both directions of the pond crossing with %i extra pixels', { tags: ['standard'] }, async (wide) => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'pond-camera');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  core.call('WasmFluidSet', 1);
  core.call('WasmDevSetWideBudget', wide);
  core.call('WasmDevSetTallBudget', wide ? 8 : 0);
  for (const pair of CLOSED_BORDERS) core.call('WasmFluidCloseBorder', pair >> 8, pair & 255, (pair & 64) ? 1 : 0);
  const ground = new Map<number, Uint8Array>();
  for (const area of [0x12, 0x13]) {
    core.call('WasmDevTeleportOverworld', area, -1, -1, 1, 1);
    ground.set(area, core.heap(core.call('WasmFluidSleepGround'), 8192).slice());
  }
  core.call('WasmDevTeleportOverworld', 0x12, 490, 427, 1, 1);
  for (let i = 0; i < 60; i += 1) core.call('WasmFluidFrame', 0);
  const world = core.heap(core.call('WasmFluidGroundBuffer'), 256 * 256 * 2);
  for (const [area, tiles] of ground) for (let row = 0; row < 32; row += 1) {
    const cell = ((area >> 3) * 32 + row) * 256 + (area & 7) * 32;
    world.set(tiles.subarray(row * 128, row * 128 + 64), cell * 2);
  }
  let previous = view(core);
  const walk = (pad: number, steps: number) => {
    for (let i = 0; i < steps; i += 1) {
      core.call('WasmFluidFrame', pad);
      const now = view(core);
      expect(now.right <= 1536 || now.bottom <= 1536, 'castle stays outside the viewport').toBe(true);
      expect(Math.abs(now.x - previous.x), 'horizontal camera step').toBeLessThanOrEqual(5);
      expect(Math.abs(now.y - previous.y), 'vertical camera step').toBeLessThanOrEqual(5);
      previous = now;
    }
  };
  for (const [pad, destination] of [[128, 0x13], [64, 0x12]] as const) {
    walk(pad, 40);
    expect(core.get8(0x8a)).toBe(destination);
  }

  core.call('WasmDevTeleportOverworld', 0x12, 320, 408, 1, 1);
  core.call('WasmFluidFrame', 0);
  previous = view(core);
  const startX = core.get16(0x22), startY = core.get16(0x20);
  walk(128 | 32, 18);
  expect(core.get16(0x22)).toBeGreaterThan(startX);
  expect(core.get16(0x20)).toBeGreaterThan(startY);
  walk(64 | 16, 18);
  walk(128 | 32, 6);
  walk(64 | 16, 6);
  walk(0, 8);
  const still = previous;
  walk(0, 8);
  expect(previous).toEqual(still);
});
