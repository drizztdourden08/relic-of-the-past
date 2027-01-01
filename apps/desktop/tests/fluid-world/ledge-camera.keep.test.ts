/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

test.skipIf(!assetBlobPath())('follows Link through takeoff and landing on a tall overworld ledge', { tags: ['critical'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'ledge-camera');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(1);
  core.call('WasmFluidSet', 1);
  expect(core.call('WasmDevTeleportOverworld', 0x22, 64, 118, 2, 1)).toBe(0);
  let highest = 0, landed = false;
  for (let frame = 0; frame < 90; frame += 1) {
    core.call('WasmFluidFrame', frame < 4 ? 0 : 32);
    const info = core.heap(core.call('WasmFluidInfo'), 8 * 4);
    const viewY = new DataView(info.buffer, info.byteOffset).getInt32(7 * 4, true);
    const rawHeight = core.get16(0x24);
    const height = core.get8(0x78) && rawHeight !== 0xffff ? rawHeight : 0;
    highest = Math.max(highest, height);
    if (highest > 60 && core.get8(0x5d) === 0) landed = true;
    const feetOnScreen = core.get16(0x20) - height + 12 - viewY;
    expect(feetOnScreen).toBeGreaterThanOrEqual(119);
    expect(feetOnScreen).toBeLessThanOrEqual(121);
  }
  expect(highest).toBeGreaterThan(60);
  expect(landed).toBe(true);
});
