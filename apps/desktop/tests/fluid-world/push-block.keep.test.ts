/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

test.skipIf(!assetBlobPath())('keeps a sliding Dam block in its extended screen band', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'dam-block');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 267, 78, 248, 420, 0, 3)).toBe(0);
  core.call('WasmFluidSet', 63);
  core.call('WasmDevSetWideBudget', 140);
  core.call('WasmDevSetTallBudget', 56);
  for (let tick = 0; tick < 90 && !core.get8(0x5fd); tick++) core.call('WasmFluidFrame', 16);
  expect(core.get8(0x5fd)).toBe(2);
  // Move the live slide to X=300 and Y=-8 relative to the stock camera.
  const x = core.get16(0xe2) + 300, y = core.get16(0xe8) - 8;
  core.set16(0x5e6, x & 255); core.set16(0x5e2, x >> 8);
  core.set16(0x5f2, y & 255); core.set16(0x5ee, y >> 8);
  core.call('WasmFluidFrame', 16);
  const snapshot = core.call('WasmGetOamSnapshot'), bytes = core.heap(snapshot + 44, 128 * 8);
  const entries = Array.from({ length: 128 }, (_, i) => bytes.subarray(i * 8, i * 8 + 8));
  const block = entries.find((slot) => slot[0] === (300 & 255) && slot[2] === 12 && slot[3] === 0x20);
  expect(block).toBeDefined();
  expect((block?.[4] ?? 0) & 1).toBe(1);
  expect(block?.[6]).toBe(0x7f);
});
