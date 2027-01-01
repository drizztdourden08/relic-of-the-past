/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from './core-harness/asset-blob-path';
import { Core } from './core-harness/core';

test.skipIf(!assetBlobPath())('a buffered confirm after quitting leaves all three title pieces at rest', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'title-after-quit');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  core.call('WasmSetGateWord', 2, core.call('WasmGetGateWord', 2) | (1 << 26));
  core.call('WasmSetTitleHidden', 1);
  // Save and Quit returns to module 0, submodule 10 (Death_Func31).
  core.set8(0x10, 0);
  core.set8(0x11, 10);
  core.set8(0x12, 10);
  core.frames(1);
  expect(core.get8(0x11)).toBe(1);
  core.frames(1, 8);
  core.frames(250);
  expect(core.get8(0x10)).toBe(0);
  expect(core.get8(0x11)).toBeGreaterThanOrEqual(7);
  const axis = (lo: number, hi: number) => [0, 1, 2].map(k => core.get8(lo + k) | (core.get8(hi + k) << 8));
  expect(axis(0x1e30, 0x1e38)).toEqual([75, 95, 117]);
  expect(axis(0x1e48, 0x1e50)).toEqual([88, 48, 88]);
});
