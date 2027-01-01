/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';
import { REPO_ROOT } from '../repo-root';

test.skipIf(!assetBlobPath())('wet artwork on a dry dungeon floor emits directional droplets at the native slosh cadence', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'puddle-footsteps');
  core.loadFixture('test-dam-lever');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 267, 78, 224, 433, 0, 3)).toBe(0);
  core.frames(10);
  core.call('WasmSetHostGateWord', 0, 16);
  const nativeRipple = core.get8(0x356);
  const heard: number[] = [];
  let tick = 0;
  vi.stubGlobal('window', { __onSoundTrace: (channel: number, id: number) => { if (channel === 1 && id === 28) heard.push(tick); } });
  try {
    const walk = (mask: number, move: number, ticks: number): number[] => {
      const events: number[] = [];
      for (let i = 0; i < ticks; i += 1) {
        tick += 1;
        core.call('WasmRoomWetTile', 4, 4, mask, mask);
        core.frames(1, move);
        events.push(core.call('WasmPuddleStep'));
        expect(core.get8(0x356)).toBe(nativeRipple);
        expect(core.get8(0x351)).toBe(0);
        expect(core.get8(0x345)).toBe(0);
      }
      return events;
    };
    expect(walk(-1, 0, 20).every((step) => !step)).toBe(true);
    expect(heard).toEqual([]);
    const fresh = (steps: readonly number[]): number[] => steps.filter((step) => ((step >> 14) & 15) === 1).map((step) => step >> 18);
    expect(fresh(walk(-1, 128, 24))).toContain(5);
    expect(fresh(walk(-1, 64, 24))).toContain(3);
    expect(fresh(walk(-1, 128, 24))).toContain(5);
    expect(heard.length).toBeGreaterThan(1);
    expect(heard.slice(1).every((at, i) => (at - (heard[i] ?? 0)) % 16 === 0)).toBe(true);
    const previous = heard.length;
    expect(walk(0, 64, 20).slice(-5)).toEqual([0, 0, 0, 0, 0]);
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
  while ((core.get8(0x1a) & 15) !== 14) core.frames(1);
  const nativeRipple = core.get8(0x356);
  const samples: number[] = [];
  for (let i = 0; i < 32; i += 1) {
    // A full-size puddle in shader cell (45, 40). The player crosses its center heading east.
    core.call('WasmWeatherPuddleCells', 44, 39, 1 << 8, 1);
    core.frames(1, 128);
    samples.push(core.call('WasmPuddleStep'));
    expect(core.get8(0x356)).toBe(nativeRipple);
  }
  expect(samples.slice(0, 9).some((step) => step >> 18 === 5)).toBe(true);
  expect(samples.slice(-6)).toEqual([0, 0, 0, 0, 0, 0]);
});

test.skipIf(!assetBlobPath())('native Swamp Palace shallows keep their wading frames without emitting shader droplets', async () => {
  const core = await Core.load(join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js'), 'swamp-shallows');
  core.loadFixture('test-sanctuary-grounds');
  core.frames(90);
  expect(core.call('WasmDevTeleportRoom', 54, 37, 200, 136, 3, 3)).toBe(0);
  core.frames(15);
  const ripples = new Set<number>();
  for (let tick = 0; tick < 24; tick += 1) {
    expect(core.call('WasmRoomWetTile', 4, 4, -1, -1)).toBe(0);
    core.frames(1, 128);
    expect(core.get8(0x351)).toBe(1);
    expect(core.call('WasmPuddleStep')).toBe(0);
    ripples.add(core.get8(0x356));
  }
  expect(ripples.size).toBeGreaterThan(1);
});
