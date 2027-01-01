/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { Core } from '../story-events/core-harness/core';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { REPO_ROOT } from '../repo-root';

test.skipIf(!assetBlobPath())('Eastern Palace room slots expose shutters and open quarter tunnels to both light passes', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'door-light');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  core.call('WasmLightSceneArm', 13);
  expect(core.call('WasmDevTeleportRoom', 168, 8, 248, 120, 2, 3)).toBe(0);
  core.frames(4);
  core.call('WasmDevDumpFrame', 0);
  const header = new Uint32Array(core.heap(core.call('WasmLightSceneFrame'), 34 * 4).slice().buffer);
  expect(header[19]).toBe(168);
  const field = (word: number): Uint16Array => new Uint16Array(core.heap(Number(header[word]), 32).slice().buffer);
  expect(Number(field(31)[1]) & 0xfe).toBe(24);
  expect(field(32)[1]).toBe(0x121c);
  expect(field(33)[1]).toBe(0);
  const center = 0x121c / 2 + 65;
  expect(core.heap(Number(header[30]) + center, 1)[0]).toBe(0xf1);
});
