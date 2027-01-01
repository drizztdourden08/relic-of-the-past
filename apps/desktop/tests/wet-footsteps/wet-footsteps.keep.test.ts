/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';
import { REPO_ROOT } from '../repo-root';

test.skipIf(!assetBlobPath())('wet artwork on a dry dungeon floor uses walking ripples and the native slosh cadence', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'puddle-footsteps');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 267, 78, 224, 433, 0, 3)).toBe(0);
  core.frames(10);
  core.call('WasmSetHostGateWord', 0, 16);
  const heard: number[] = [];
  let tick = 0;
  vi.stubGlobal('window', { __onSoundTrace: (channel: number, id: number) => { if (channel === 1 && id === 28) heard.push(tick); } });
  try {
    const walk = (mask: number, move: number, ticks: number): Set<number> => {
      const animation = new Set<number>();
      for (let i = 0; i < ticks; i += 1) {
        tick += 1;
        core.call('WasmRoomWetTile', 4, 4, mask, mask);
        core.frames(1, move);
        animation.add(core.get8(0x356));
        expect(core.get8(0x351)).toBe(0);
        expect(core.get8(0x345)).toBe(0);
      }
      return animation;
    };
    expect(walk(-1, 0, 20).size).toBe(1);
    expect(heard).toEqual([]);
    expect(walk(-1, 128, 12).size).toBeGreaterThan(1);
    walk(-1, 64, 24);
    walk(-1, 128, 24);
    expect(heard.length).toBeGreaterThan(1);
    expect(heard.slice(1).every((at, i) => (at - (heard[i] ?? 0)) % 16 === 0)).toBe(true);
    const previous = heard.length;
    expect(walk(0, 64, 20).size).toBe(1);
    expect(heard).toHaveLength(previous);
  } finally {
    vi.unstubAllGlobals();
  }
});

test.skipIf(!assetBlobPath())('leaves a generated puddle while walking across the Sanctuary grounds', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'rain-puddle');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportOverworld', 0x13, 286, 84, -1, 1)).toBe(0);
  core.frames(4);
  const samples: number[] = [];
  for (let i = 0; i < 32; i += 1) {
    // A full-size puddle in shader cell (45, 40). The player crosses its center heading east.
    core.call('WasmWeatherPuddleCells', 44, 39, 1 << 8, 1);
    core.frames(1, 128);
    samples.push(core.get8(0x356));
  }
  expect(new Set(samples.slice(0, 9)).size).toBeGreaterThan(3);
  expect(new Set(samples.slice(-6)).size).toBe(1);
});
