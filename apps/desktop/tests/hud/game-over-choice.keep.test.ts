/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';
import { REPO_ROOT } from '../repo-root';

test.skipIf(!assetBlobPath())('the styled death menu shares the native selection and confirms every choice', { tags: ['critical'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'game-over-menu');
  core.loadFixture('test-sanctuary-grounds');
  core.setGateWord(2, 1 << 21);
  core.set8(0xf36d, 0);
  core.set8(0x373, 8);
  for (let tick = 0; tick < 720 && !(core.get8(0x10) === 18 && core.get8(0x11) === 9); tick++) core.frames(1);
  expect([core.get8(0x10), core.get8(0x11)]).toEqual([18, 9]);
  const menu = core.saveStateBytes(1);
  for (const choice of [0, 1, 2]) {
    core.loadStateBytes(menu);
    expect(core.call('WasmFileSelectPoint', 3)).toBe(0);
    expect(core.call('WasmFileSelectPoint', choice)).toBe(1);
    expect(core.get8(0xb0)).toBe(choice);
    expect(core.call('WasmFileSelectPress')).toBe(1);
    for (let tick = 0; tick < 4 && core.get8(0x10) === 18; tick++) core.frames(1);
    expect(core.get8(0x10)).toBe(choice === 1 ? 0 : 5);
  }
});
