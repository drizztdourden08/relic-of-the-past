/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

test.skipIf(!assetBlobPath())('first entry into East Cannonball keeps the camera moving continuously', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'first-room-camera');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  core.call('WasmFluidSet', 4);
  core.call('WasmFluidFrame', 0);
  core.call('WasmDevSetWideBudget', 96);
  core.call('WasmDevSetTallBudget', 24);
  core.call('WasmLightSceneArm', 13);
  core.call('WasmFluidCoverShares', 2, 448, 272);
  expect(core.call('WasmDevTeleportRoom', 185, 8, 455, 120, 3, 3)).toBe(0);

  let previous: number | undefined;
  let first = 0;
  for (let frame = 0; frame < 130; frame += 1) {
    core.call('WasmFluidFrame', 128);
    const info = core.heap(core.call('WasmFluidInfo'), 17 * 4);
    const x = new DataView(info.buffer, info.byteOffset, info.byteLength).getInt32(6 * 4, true);
    if (previous === undefined) first = x;
    else expect(Math.abs(x - previous)).toBeLessThanOrEqual(5);
    previous = x;
  }
  expect(core.get16(0xa0)).toBe(186);
  expect((previous ?? first) - first).toBe(256);
});
