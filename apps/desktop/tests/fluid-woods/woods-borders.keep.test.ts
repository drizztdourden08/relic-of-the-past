/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const wasm = join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js');

const crossings = [
  [17, 392, 42, 0, 0], [0, 904, 968, 1, 17],
  [16, 88, 42, 0, 0], [0, 88, 968, 1, 16],
  [16, 376, 42, 0, 0], [0, 376, 968, 1, 16],
  [2, 18, 160, 2, 0], [0, 980, 160, 3, 2],
  [2, 18, 116, 2, 0], [0, 980, 116, 3, 2],
].map(([area = 0, x = 0, y = 0, facing = 0, destination = 0]) => ({ area, x, y, facing, destination }));

const layGround = (core: Core, place: number, tiles: Uint8Array): void => {
  const ground = core.heap(core.call('WasmFluidGroundBuffer'), 256 * 256 * 2);
  const columns = place === 0 ? 64 : 32, worldX = (place % 8) * 32, worldY = Math.floor(place / 8) * 32;
  for (let row = 0; row < columns; row += 1) {
    ground.set(tiles.subarray(row * 128, row * 128 + columns * 2), ((worldY + row) * 256 + worldX) * 2);
  }
};

const standAtBorder = async ({ area, x, y, facing, destination }: (typeof crossings)[number]): Promise<Core> => {
  const core = await Core.load(wasm, 'woods-border');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', destination, -1, -1, facing, 1)).toBe(0);
  const neighbor = core.heap(core.call('WasmFluidSleepGround'), 8192).slice();
  expect(core.call('WasmDevTeleportOverworld', area, x, y, facing, 1)).toBe(0);
  core.call('WasmFluidSet', 1);
  core.call('WasmFluidFrame', 0);
  layGround(core, area, core.heap(core.call('WasmFluidSleepGround'), 8192));
  layGround(core, destination, neighbor);
  return core;
};

const placeOnWay = (core: Core, facing: number): { player: number; view: number } => {
  const bytes = core.heap(core.call('WasmFluidInfo'), 32), isUpright = facing < 2;
  return { player: core.get16(isUpright ? 0x20 : 0x22), view: new DataView(bytes.buffer, bytes.byteOffset).getInt32(isUpright ? 28 : 24, true) };
};

const hold = (core: Core, pad: number, frames: number): void => {
  for (let i = 0; i < frames; i += 1) core.call('WasmFluidFrame', pad);
};

const turnBackAtSeam = (core: Core, { area, facing }: (typeof crossings)[number]): void => {
  const { player } = placeOnWay(core, facing);
  hold(core, 0, 8);
  expect(placeOnWay(core, facing).player, 'stops at the seam').toBe(player);
  hold(core, 16 << (facing ^ 1), 16);
  expect(core.get8(0x8a), 'can return across the seam').toBe(area);
  hold(core, 16 << facing, 16);
};

const walkAcross = (core: Core, crossing: (typeof crossings)[number]): { distance: number; areas: number[] } => {
  const { facing, destination } = crossing, direction = facing % 2 === 0 ? -1 : 1, areas = new Set<number>();
  let before = placeOnWay(core, facing), distance = 0, hasTurned = false, isDone = false;
  for (let frame = 0; frame < 100 && !isDone; frame += 1) {
    hold(core, 16 << facing, 1);
    const now = placeOnWay(core, facing), step = (now.player - before.player) * direction;
    expect(Math.abs(now.view - before.view), 'camera displacement').toBeLessThanOrEqual(5);
    expect(core.get8(0x11), 'visible native transition').toBe(0);
    expect(step, 'backtracking').toBeGreaterThanOrEqual(0);
    expect(step, 'visible displacement').toBeLessThanOrEqual(3);
    before = now;
    if (!hasTurned && core.get8(0x8a) === destination) {
      turnBackAtSeam(core, crossing);
      before = placeOnWay(core, facing);
      hasTurned = true;
    } else {
      distance += step;
      areas.add(core.get8(0x8a));
      isDone = hasTurned && distance >= 50;
    }
  }
  return { distance, areas: [...areas] };
};

const overlayOf = (core: Core, area: number): number => {
  if (area === 0) return core.get8(0xf300) & 0x40 ? 0x9e : 0x9d;
  return core.get8(0xf3c5) < 2 ? 0x9f : 0x96;
};

test.skipIf(!assetBlobPath()).each(crossings)('walks the woods tunnel from area $area at ($x,$y) heading $facing to $destination', { tags: ['standard'] }, async (crossing) => {
  const { area, destination } = crossing, core = await standAtBorder(crossing);
  const { distance, areas } = walkAcross(core, crossing);
  expect(areas).toEqual([area, destination]);
  expect(distance).toBeGreaterThanOrEqual(50);
  expect(core.get8(0x130), 'native destination music').toBe(core.get8(0x15b00 + destination) & 15);
  expect(core.get8(0x8c), 'native destination overlay').toBe(overlayOf(core, destination));
});

test.skipIf(!assetBlobPath())('keeps the forest wall solid beside the tunnel', { tags: ['standard'] }, async () => {
  const core = await Core.load(wasm, 'woods-wall');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', 17, 360, 42, 0, 1)).toBe(0);
  core.call('WasmFluidSet', 1);
  for (let i = 0; i < 80; i += 1) core.call('WasmFluidFrame', 16);
  expect(core.get8(0x8a)).toBe(17);
  expect(core.get16(0x20)).toBeGreaterThanOrEqual(1024);
});

test.skipIf(!assetBlobPath())('continues the neighbouring tree crowns above all three southern mouths', { tags: ['standard'] }, async () => {
  const core = await Core.load(wasm, 'woods-crowns');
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
  const southRecord = core.heap(core.call('WasmNextLandTiles', 17), 4);
  const southPointer = new DataView(southRecord.buffer, southRecord.byteOffset).getUint32(0, true);
  const south = new Uint16Array(southRecord.buffer, southPointer, 64 * 128);
  expect(south[104 - 64]).toBe(0x3012);
  expect(south[122 - 64]).toBe(0x3022);
});
