/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { Core } from '../story-events/core-harness/core';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';

const bush = { x: 560, y: 336, size: 16 };
const ticks = [0, 16, 32, 48];

const picture = (core: Core, parts: number): Uint32Array => {
  core.call('WasmSetEnvironmentSpriteParts', parts);
  const ptr = core.call('WasmDevDumpFrame', 0);
  const length = core.call('WasmDevDumpFrameWidth') * core.call('WasmDevDumpFrameHeight');
  return new Uint32Array(core.heap(ptr, length * 4).slice().buffer);
};

const changes = (core: Core): number => {
  const original = picture(core, 0), animated = picture(core, 16);
  expect(Buffer.from(picture(core, 0).buffer).equals(Buffer.from(original.buffer))).toBe(true);
  const width = core.call('WasmDevDumpFrameWidth');
  const left = bush.x - core.get16(0xe2) + (width - 256) / 2;
  const top = bush.y - core.get16(0xe8);
  let count = 0;
  for (let y = 0; y < bush.size; y++) {
    for (let x = 0; x < bush.size; x++) {
      const at = (top + y) * width + left + x;
      if (original[at] !== animated[at]) count++;
    }
  }
  return count;
};

test.skipIf(!assetBlobPath())('keeps wind subtle, bends a brushed bush farther and stops drawing it when cut', { tags: ['standard'] }, async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'round bush');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(32);
  expect(core.call('WasmDevTeleportOverworld', 0, 544, 330, 3, 1)).toBe(0);
  core.frames(45);
  core.call('WasmSetFeatures2', 8192);
  core.frames(2);

  const poses = () => ticks.map(tick => { core.set8(0x1a, tick); return changes(core); });
  const idle = poses();
  expect(idle.filter(count => count === 0)).toHaveLength(2);
  expect(Math.max(...idle)).toBeGreaterThan(0);
  core.set8(0xf0, 1);
  expect(changes(core)).toBeGreaterThan(Math.max(...idle));
  core.set8(0x2f, 6);
  core.play([{ hold: ['B'], frames: 1 }, { hold: [], frames: 20 }]);
  expect(poses()).toEqual([0, 0, 0, 0]);
});
