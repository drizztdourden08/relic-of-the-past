/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const cases = [
  { name: 'stock', enabled: 0, vanillaSafe: 0, quick: false },
  { name: 'quick', enabled: 1, vanillaSafe: 0, quick: true },
  { name: 'Vanilla Safe', enabled: 1, vanillaSafe: 32, quick: false },
];

test.skipIf(!assetBlobPath()).each(cases)('$name floor switch preserves the shutter operation', async ({ enabled, vanillaSafe, quick }) => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'floor-switch');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  core.call('WasmSetFloorSwitchFeedback', enabled);
  core.setGateWord(3, vanillaSafe);
  expect(core.call('WasmDevTeleportRoom', 0x1e, 8, 120, 120, 2, 3)).toBe(0);
  core.frames(35);

  // The southeast toggle plate in room 0x1e and its native shutter collision mask.
  expect(core.get8(0x12000 + 0xc34)).toBe(0x24);
  const startX = (core.get16(0x22) & ~511) + 417;
  core.set16(0x22, startX);
  core.set16(0x20, (core.get16(0x20) & ~511) + 370);
  core.set16(0x468, 1);
  core.set16(0x68c, 0);
  core.set8(0x430, 0);
  core.frames(1);
  expect(core.get8(0x11)).toBe(quick ? 0 : 23);
  const shift = (): number => (core.get16(0x11e) - core.get16(0xe2)) << 16 >> 16;
  expect(shift()).toBe(quick ? 1 : 0);
  core.frames(2, 128);
  expect(shift()).toBe(quick ? -1 : 0);
  core.frames(6, 128);
  expect(core.get16(0x22) > startX).toBe(quick);
  expect(shift()).toBe(0);
  expect(core.get16(0x68c) !== 0).toBe(quick);
  core.frames(45);
  expect(core.get16(0x68c)).not.toBe(0);
  expect(core.get8(0x11)).toBe(0);
});
