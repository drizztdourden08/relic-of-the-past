/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { CLOSED_BORDERS } from '@app/game/fluid/fluid-borders.constants';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const load = async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'desert-camera');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  core.call('WasmFluidSet', 1);
  core.call('WasmDevSetWideBudget', 85);
  core.call('WasmDevSetTallBudget', 24);
  for (const pair of CLOSED_BORDERS) core.call('WasmFluidCloseBorder', pair >> 8, pair & 255, (pair & 64) ? 1 : 0);
  return core;
};

const view = (core: Core) => {
  const bytes = core.heap(core.call('WasmFluidInfo'), 24);
  const fields = new DataView(bytes.buffer, bytes.byteOffset);
  const x = fields.getInt32(8, true), y = fields.getInt32(12, true);
  return { x, y, right: x + fields.getInt32(16, true), bottom: y + fields.getInt32(20, true) };
};

const place = (core: Core, area: number, x: number, y: number) => {
  expect(core.call('WasmDevTeleportOverworld', area, x, y, 1, 1)).toBe(0);
  for (let i = 0; i < 60; i += 1) core.call('WasmFluidFrame', 0);
  return view(core);
};

test.skipIf(!assetBlobPath())('keeps the desert hidden from the terrace corner, the grove diagonal and the north cliffs', { tags: ['standard'] }, async () => {
  const core = await load();
  expect(place(core, 0x32, 60, 48).x).toBeGreaterThanOrEqual(1024);
  const desert = place(core, 0x30, 990, 16);
  expect(desert.right).toBeLessThanOrEqual(1024);
  expect(desert.y).toBeGreaterThanOrEqual(3072);
  expect(place(core, 0x28, 388, 470).bottom).toBeLessThanOrEqual(3072);
  expect(place(core, 0x30, 388, 16).y).toBeGreaterThanOrEqual(3072);

  let previous = place(core, 0x2a, 50, 480);
  for (const pad of [0, 16, 32, 64, 128, 16, 32, 0]) {
    for (let i = 0; i < 6; i += 1) {
      core.call('WasmFluidFrame', pad);
      const now = view(core);
      expect(now.x >= 1024 || now.bottom <= 3072, 'diagonal desert is outside the viewport').toBe(true);
      expect(Math.abs(now.x - previous.x)).toBeLessThanOrEqual(5);
      expect(Math.abs(now.y - previous.y)).toBeLessThanOrEqual(5);
      previous = now;
    }
  }
  for (let i = 0; i < 30; i += 1) core.call('WasmFluidFrame', 0);
  const still = view(core);
  for (let i = 0; i < 60; i += 1) {
    core.call('WasmFluidFrame', 0);
    expect(view(core)).toEqual(still);
  }
});

test.skipIf(!assetBlobPath())('shows the grove through its north and east walls in either direction', { tags: ['standard'] }, async () => {
  const core = await load();
  expect(place(core, 0x2a, 250, 30).y).toBeLessThan(2560);
  for (let i = 0; i < 90; i += 1) core.call('WasmFluidFrame', 16);
  expect(core.get8(0x8a), 'native north wall').toBe(0x2a);
  expect(place(core, 0x22, 250, 472).bottom).toBeGreaterThan(2560);
  expect(place(core, 0x2a, 482, 250).right).toBeGreaterThan(1536);
  for (let i = 0; i < 90; i += 1) core.call('WasmFluidFrame', 128);
  expect(core.get8(0x8a), 'native east wall').toBe(0x2a);
  expect(place(core, 0x2b, 30, 250).x).toBeLessThan(1536);
});

const trails = [[0x28, 32, 462, 32, 0x30], [0x30, 32, 42, 16, 0x28],
  [0x30, 962, 690, 128, 0x3a], [0x3a, 38, 176, 64, 0x30],
  [0x2a, 48, 465, 32, 0x32], [0x32, 48, 42, 16, 0x2a],
  [0x2a, 104, 465, 32, 0x32], [0x32, 104, 42, 16, 0x2a],
  [0x2a, 30, 416, 64, 0x29], [0x29, 465, 416, 128, 0x2a]].map(([area = 0, x = 0, y = 0, pad = 0, next = 0]) => ({ area, x, y, pad, next }));

test.skipIf(!assetBlobPath()).each(trails)('walks the real trail from $area at ($x,$y), input $pad, to $next', { tags: ['standard'] }, async ({ area, x, y, pad, next }) => {
  const core = await load();
  expect(core.call('WasmDevTeleportOverworld', next, -1, -1, 1, 1)).toBe(0);
  const ground = core.heap(core.call('WasmFluidSleepGround'), 8192).slice();
  let previous = place(core, area, x, y);
  const world = core.heap(core.call('WasmFluidGroundBuffer'), 256 * 256 * 2);
  const columns = next === 0x30 ? 64 : 32;
  for (let row = 0; row < columns; row += 1) {
    const at = ((next >> 3) * 32 + row) * 256 + (next & 7) * 32;
    world.set(ground.subarray(row * 128, row * 128 + columns * 2), at * 2);
  }
  for (let i = 0; i < 80; i += 1) {
    core.call('WasmFluidFrame', pad);
    const now = view(core);
    expect(Math.abs(now.x - previous.x), 'horizontal camera step').toBeLessThanOrEqual(5);
    expect(Math.abs(now.y - previous.y), 'vertical camera step').toBeLessThanOrEqual(5);
    previous = now;
  }
  expect(core.get8(0x8a)).toBe(next);
  expect(core.get8(0x11), 'fluid crossing').toBe(0);
});
