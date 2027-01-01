/* @layer test @kind test */
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REPO_ROOT } from '../repo-root';
import { assetBlobPath } from '../story-events/core-harness/asset-blob-path';
import { Core } from '../story-events/core-harness/core';

const mapChest = 170, cannonball = 186, roomPlace = 0x1000;
const actors = (core: Core) => Array.from({ length: 16 }, (_, slot) => ({
  slot, id: core.get8(0xbc0 + slot), state: core.get8(0xdd0 + slot), type: core.get8(0xe20 + slot),
  x: core.get8(0xd10 + slot) + 256 * core.get8(0xd30 + slot), y: core.get8(0xd00 + slot) + 256 * core.get8(0xd20 + slot),
  hp: core.get8(0xe50 + slot),
})).filter(actor => actor.state === 9);

const walkIntoRoom = (core: Core, from: number, pad: number): void => {
  for (let i = 0; i < 90 && core.get16(0xa0) === from; i++) core.call('WasmFluidFrame', pad);
};

const putEnemyInView = (core: Core): number => {
  const enemy = actors(core).find(actor => actor.type === 0xa7);
  if (!enemy) throw new Error('Map Chest Room enemy missing');
  core.set8(0xd00 + enemy.slot, 432 & 255);
  core.set8(0xd20 + enemy.slot, (mapChest >> 4) * 2 + 1);
  core.set8(0xe50 + enemy.slot, 1);
  return enemy.slot;
};

const pixelChanges = (drawn: Uint8Array, hidden: Uint8Array, { width, height, x, y }: { width: number; height: number; x: number; y: number }): number => {
  let changed = 0;
  for (let row = Math.max(0, y - 24); row < Math.min(height, y + 32); row++) {
    for (let col = Math.max(0, x - 16); col < Math.min(width, x + 32); col++) {
      const at = (row * width + col) * 4;
      if (drawn[at] !== hidden[at] || drawn[at + 1] !== hidden[at + 1] || drawn[at + 2] !== hidden[at + 2]) changed++;
    }
  }
  return changed;
};

test.skipIf(!assetBlobPath())('Map Chest enemies stay drawn and idle across the south doorway and retain position and HP on reversal', { tags: ['standard'] }, async () => {
  const wasm = join(REPO_ROOT, 'apps/desktop/public/wasm/zelda3.js');
  const live = await Core.load(wasm, 'live-room'), sleeper = await Core.load(wasm, 'departed-room');
  live.loadFixture('test-dam-lever');
  live.frames(90);
  expect(live.call('WasmDevTeleportRoom', mapChest, 8, 120, 456, 1, 3)).toBe(0);
  live.call('WasmFluidSet', 4);
  live.call('WasmFluidFrame', 0);
  const departures: number[] = [];
  live.onFluidLeaving(place => {
    departures.push(place - roomPlace);
    if (place !== roomPlace + mapChest) return;
    const bytes = live.call('WasmFluidMemoryEnd');
    sleeper.heap(0, bytes).set(live.heap(0, bytes));
    sleeper.call('WasmFluidSleepHere', place);
  });
  const slot = putEnemyInView(live);
  walkIntoRoom(live, mapChest, 32);
  expect(departures).toEqual([mapChest]);
  const left = actors(sleeper);
  const survivor = left.find(actor => actor.slot === slot);
  if (!survivor) throw new Error('Living enemy disappeared on departure');
  const info = live.heap(live.call('WasmFluidInfo'), 68);
  const view = new DataView(info.buffer, info.byteOffset, info.byteLength);
  const width = view.getInt32(16, true), height = view.getInt32(20, true), viewX = view.getInt32(24, true), viewY = view.getInt32(28, true);
  const leftX = view.getInt32(8, true), topY = view.getInt32(12, true);
  const pixels = sleeper.call('WasmFluidUnder', width, height);
  const render = (): Uint8Array => {
    sleeper.call('WasmFluidSleepFrame', viewX, viewY, 1, pixels, width * 4, 1);
    return sleeper.heap(pixels, width * height * 4);
  };
  for (let i = 0; i < 180; i++) {
    sleeper.call('WasmFluidSleepFrame', viewX, viewY, 1, 0, 0, 0);
    live.call('WasmFluidFrame', 0);
  }
  expect(actors(sleeper)).toEqual(left);
  const drawn = render().slice();
  sleeper.set8(0xdd0 + slot, 0);
  const hidden = render();
  expect(pixelChanges(drawn, hidden, { width, height, x: survivor.x - leftX, y: survivor.y - topY }), 'visible enemy pixels').toBeGreaterThan(12);
  walkIntoRoom(live, cannonball, 16);
  expect(departures).toEqual([mapChest, cannonball]);
  expect(live.get16(0xa0)).toBe(mapChest);
  expect(actors(live).find(actor => actor.id === survivor.id)).toMatchObject({ x: survivor.x, y: survivor.y, hp: survivor.hp });
});