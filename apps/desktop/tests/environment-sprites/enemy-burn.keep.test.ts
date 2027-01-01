/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { Core } from '../story-events/core-harness/core';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';

const spriteState = 0xdd0;
const deathTimer = 0xdf0;
const spriteType = 0xe20;
const guardType = 0x49;
const guardHealth = 0xe50;
const pendingDamage = 0xce2;
const recoilTimer = 0xef0;

const countEmbers = (core: Core, x: number, y: number): number => {
  const ptr = core.call('WasmDevDumpFrame', 0);
  const width = core.call('WasmDevDumpFrameWidth');
  const height = core.call('WasmDevDumpFrameHeight');
  const pixels = new Uint32Array(core.heap(ptr, width * height * 4).slice().buffer);
  let count = 0;
  for (let row = y - 24; row < y + 24; row++) {
    for (let col = x - 24; col < x + 24; col++) {
      const color = (pixels[row * width + col] ?? 0) & 0xffffff;
      if (color === 0xffb508 || color === 0xfff752) count++;
    }
  }
  return count;
};

const settings = [
  { name: 'enhanced', enabled: 1, vanillaSafe: 0, expectEmbers: true },
  { name: 'original', enabled: 0, vanillaSafe: 0, expectEmbers: false },
  { name: 'vanilla safe', enabled: 1, vanillaSafe: 32, expectEmbers: false },
];

test.skipIf(!assetBlobPath()).each(settings)('uses the right death effect in $name and retains the puff', { tags: ['standard'] }, async ({ enabled, vanillaSafe, expectEmbers }) => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'enemy burn');
  core.loadFixture('test-sanctuary-grounds');
  core.call('WasmSetEnemyBurn', enabled);
  core.setGateWord(3, vanillaSafe);
  core.frames(32);
  core.call('WasmDevSetWideBudget', 0);
  expect(core.call('WasmDevTeleportOverworld', 0x1b, -1, -1, -1, 1)).toBe(0);
  core.frames(45);

  const k = Array.from({ length: 16 }, (_, slot) => slot).find(slot => core.get8(spriteState + slot) === 9 && core.get8(spriteType + slot) === guardType);
  if (k === undefined) throw new Error('Castle guard was not loaded');
  const x = core.get8(0xd30 + k) * 256 + core.get8(0xd10 + k) - core.get16(0xe2);
  const screenY = 105;
  const y = core.get16(0xe8) + screenY;
  core.set8(0xd00 + k, y);
  core.set8(0xd20 + k, y >> 8);

  core.set8(guardHealth + k, 1);
  core.set8(pendingDamage + k, 4);
  core.set8(recoilTimer + k, 0x99);
  core.frames(2);
  expect(core.get8(spriteState + k)).toBe(6);
  expect(countEmbers(core, x, screenY)).toBe(0);

  let peak = 0;
  for (let i = 0; i < 37 && core.get8(deathTimer + k) > 5; i++) {
    core.frames(1);
    peak = Math.max(peak, countEmbers(core, x, screenY));
  }
  expect(peak > 0).toBe(expectEmbers);
  expect(core.get8(deathTimer + k)).toBe(5);
  expect(countEmbers(core, x, screenY)).toBe(0);

  const hasPuff = Array.from({ length: 128 }, (_, slot) => 0x800 + slot * 4).some(address =>
    core.get8(address + 2) === 0xa9 && Math.abs(core.get8(address) - x) < 24 &&
    Math.abs(core.get8(address + 1) - screenY) < 24);
  expect(hasPuff).toBe(true);
});
