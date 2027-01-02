/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { Core } from '../story-events/core-harness/core';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';

test.skipIf(!assetBlobPath())('switches individual outdoor artwork on the running core', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'environment-sprites');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', 0x18, 256, 256, -1, 1)).toBe(0);
  core.frames(64);
  core.call('WasmSetFeatures2', 8192);
  core.frames(2);
  core.call('WasmLightSceneArm', 1);
  const rows = (mask: number): Set<number> => {
    core.call('WasmSetEnvironmentSpriteParts', mask);
    expect(core.call('WasmEnvironmentSpriteParts')).toBe(mask);
    const pointer = core.call('WasmLightTilesCorrected');
    const header = new Int32Array(core.heap(pointer, 16).buffer, pointer, 4);
    const count = header[0] ?? 0, place = header[1] ?? 0;
    const places = new Uint16Array(core.heap(place, count * 4).buffer, place, count * 2);
    return new Set(places.filter((_, i) => i % 2 === 1));
  };
  const crowns = rows(1), roots = rows(2), cliff = rows(4);
  expect(crowns.size).toBeGreaterThan(0);
  expect(roots.size).toBeGreaterThan(0);
  expect(cliff.size).toBeGreaterThan(0);
  expect([...roots, ...cliff].some((row) => crowns.has(row))).toBe(false);
  expect(rows(15)).toEqual(new Set([...crowns, ...roots, ...cliff]));
  expect(rows(0).size).toBe(0);
  core.call('WasmSetFeatures2', 0);
  core.frames(2);
  expect(core.call('WasmEnvironmentSpriteParts')).toBe(0);
});
