/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const LOBBY = 185, EAST_CANNONBALL = 186, RIGHT = 128;
const ROOMS = 4, LIGHT_SCENE = 1 | 4 | 8, HOST_LIGHT = 2;
const GAP = 5;
const HEADER = { mask: 0, width: 1, height: 2, room: 19, plain: 24 } as const;

const checkLightingInput = (core: Core): void => {
  expect(core.call('WasmDevDumpFrame', 0)).toBeGreaterThan(0);
  const bytes = core.heap(core.call('WasmLightSceneFrame'), 32 * 4);
  const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const at = (field: keyof typeof HEADER): number => header.getUint32(HEADER[field] * 4, true);
  expect(at('room')).toBe(EAST_CANNONBALL);
  expect(at('plain')).toBeGreaterThan(0);
  const pixels = at('width') * at('height'), mask = core.heap(at('mask'), pixels * 2);
  const plainBytes = core.heap(at('plain'), pixels * 4);
  const plain = new DataView(plainBytes.buffer, plainBytes.byteOffset, plainBytes.byteLength);
  let gaps = 0, colored = 0, coloredGaps = 0;
  for (let pixel = 0; pixel < pixels; pixel += 1) {
    const hasColor = (plain.getUint32(pixel * 4, true) & 0xffffff) !== 0;
    if (mask[pixel * 2] === GAP) {
      gaps += 1;
      coloredGaps += Number(hasColor);
    } else colored += Number(hasColor);
  }
  expect(gaps).toBeGreaterThan(1000);
  expect(colored).toBeGreaterThan(100);
  expect(coloredGaps).toBe(0);
};

test.skipIf(!assetBlobPath())('the East Cannonball transition keeps unloaded space black in the lighting shader input', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'dark-room-transition');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  core.call('WasmDevSetWideBudget', 96);
  core.call('WasmDevSetTallBudget', 24);
  core.call('WasmLightSceneArm', LIGHT_SCENE);
  core.call('WasmFluidSet', ROOMS);
  core.call('WasmFluidFrame', 0);
  core.call('WasmFluidCoverShares', HOST_LIGHT, 448, 272);
  expect(core.call('WasmDevTeleportRoom', LOBBY, 8, 455, 120, 3, 3)).toBe(0);
  for (let step = 0; step < 80 && core.get16(0xa0) === LOBBY; step += 1) core.call('WasmFluidFrame', RIGHT);
  expect(core.get16(0xa0)).toBe(EAST_CANNONBALL);

  for (let frame = 0; frame < 4; frame += 1) {
    checkLightingInput(core);
    for (let step = 0; step < 8; step += 1) core.call('WasmFluidFrame', RIGHT);
  }
});
