/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const crossings = [
  [17, 392, 42, 0, 0], [0, 904, 968, 1, 17],
  [16, 88, 42, 0, 0], [0, 88, 968, 1, 16],
  [16, 376, 42, 0, 0], [0, 376, 968, 1, 16],
  [2, 18, 160, 2, 0], [0, 980, 160, 3, 2],
  [2, 18, 116, 2, 0], [0, 980, 116, 3, 2],
] as const;

test.skipIf(!assetBlobPath()).each(crossings)('walks the woods tunnel from area %i at (%i,%i) heading %i to %i', async (area, x, y, facing, destination) => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'woods-border');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', destination, -1, -1, facing, 1)).toBe(0);
  const neighbor = core.heap(core.call('WasmFluidSleepGround'), 8192).slice();
  expect(core.call('WasmDevTeleportOverworld', area, x, y, facing, 1)).toBe(0);
  core.call('WasmFluidSet', 1);
  core.call('WasmFluidFrame', 0);
  const ground = core.heap(core.call('WasmFluidGroundBuffer'), 256 * 256 * 2);
  const own = core.heap(core.call('WasmFluidSleepGround'), 8192);
  for (const [place, tiles] of [[area, own], [destination, neighbor]] as const) {
    const columns = place === 0 ? 64 : 32;
    const worldX = (place % 8) * 32;
    const worldY = Math.floor(place / 8) * 32;
    for (let row = 0; row < columns; row += 1) {
      ground.set(tiles.subarray(row * 128, row * 128 + columns * 2), ((worldY + row) * 256 + worldX) * 2);
    }
  }
  let previous = core.get16(facing < 2 ? 0x20 : 0x22);
  const direction = facing === 0 || facing === 2 ? -1 : 1;
  let distance = 0;
  let stopped = false;
  const camera = (): number => {
    const bytes = core.heap(core.call('WasmFluidInfo'), 32);
    return new DataView(bytes.buffer, bytes.byteOffset).getInt32(facing < 2 ? 28 : 24, true);
  };
  let lastView = camera();
  const areas = new Set<number>();
  for (let frame = 0; frame < 100; frame += 1) {
    core.call('WasmFluidFrame', 16 << facing);
    const current = core.get16(facing < 2 ? 0x20 : 0x22);
    const view = camera();
    expect(Math.abs(view - lastView), 'camera displacement').toBeLessThanOrEqual(5);
    lastView = view;
    const step = (current - previous) * direction;
    expect(core.get8(0x11), 'visible native transition').toBe(0);
    expect(step, 'backtracking').toBeGreaterThanOrEqual(0);
    expect(step, 'visible displacement').toBeLessThanOrEqual(3);
    if (!stopped && core.get8(0x8a) === destination) {
      for (let i = 0; i < 8; i += 1) core.call('WasmFluidFrame', 0);
      expect(core.get16(facing < 2 ? 0x20 : 0x22), 'stops at the seam').toBe(current);
      const opposite = facing ^ 1;
      for (let i = 0; i < 16; i += 1) core.call('WasmFluidFrame', 16 << opposite);
      expect(core.get8(0x8a), 'can return across the seam').toBe(area);
      for (let i = 0; i < 16; i += 1) core.call('WasmFluidFrame', 16 << facing);
      previous = core.get16(facing < 2 ? 0x20 : 0x22);
      lastView = camera();
      stopped = true;
      continue;
    }
    distance += step;
    areas.add(core.get8(0x8a));
    previous = current;
    if (core.get8(0x8a) === destination && distance >= 50) break;
  }
  expect([...areas]).toEqual([area, destination]);
  expect(distance).toBeGreaterThanOrEqual(50);
  expect(core.get8(0x130), 'native destination music').toBe(core.get8(0x15b00 + destination) & 15);
  const forestOverlay = core.get8(0xf300) & 0x40 ? 0x9e : 0x9d;
  const fieldOverlay = core.get8(0xf3c5) < 2 ? 0x9f : 0x96;
  expect(core.get8(0x8c), 'native destination overlay').toBe(destination === 0 ? forestOverlay : fieldOverlay);
});

test.skipIf(!assetBlobPath())('keeps the forest wall solid beside the tunnel', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'woods-wall');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', 17, 360, 42, 0, 1)).toBe(0);
  core.call('WasmFluidSet', 1);
  for (let i = 0; i < 80; i += 1) core.call('WasmFluidFrame', 16);
  expect(core.get8(0x8a)).toBe(17);
  expect(core.get16(0x20)).toBeGreaterThanOrEqual(1024);
});

test.skipIf(!assetBlobPath())('continues the neighbouring tree crowns above all three southern mouths', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'woods-crowns');
  core.loadFixture('test-sanctuary-grounds');
  core.call('WasmFluidSet', 1);
  core.call('WasmLightSceneArm', 3);
  expect(core.call('WasmDevTeleportOverworld', 0, 96, 968, 1, 1)).toBe(0);
  core.call('WasmFluidFrame', 0);
  const record = core.heap(core.call('WasmNextLandTiles', 0), 4);
  const pointer = new DataView(record.buffer, record.byteOffset).getUint32(0, true);
  const map = new Uint16Array(record.buffer, pointer, 128 * 128);
  const roof = [0x303c, 0x3000, 0x3010, 0x3020];
  for (const mouth of [12, 48, 114]) {
    roof.forEach((word, row) => {
      const center = (124 + row) * 128 + mouth;
      expect(map[center]).toBe(word);
      expect(map[center - 1]).toBe(word | 0x4000);
    });
  }
  // Two crowns beside the eastern tunnel start at different heights and both continue below the border.
  const southRecord = core.heap(core.call('WasmNextLandTiles', 17), 4);
  const southPointer = new DataView(southRecord.buffer, southRecord.byteOffset).getUint32(0, true);
  const south = new Uint16Array(southRecord.buffer, southPointer, 64 * 128);
  expect(south[104 - 64]).toBe(0x3012);
  expect(south[122 - 64]).toBe(0x3022);
});
