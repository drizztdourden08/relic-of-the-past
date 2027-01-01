/* @layer test @kind test */
import { expect, test } from 'vitest';
import { openWays } from '../../src/shadow-casting/live-scene/joined-rooms/open-ways';
import { withOpenWays } from '../../src/shadow-casting/live-scene/joined-rooms/with-open-ways';
import { roomScissor } from '../../src/shadow-casting/renderer/room-scissor';

test('the Compass Room quarter shutter passes light through its openings and keeps its bars opaque', { tags: ['standard'] }, () => {
  const kinds = new Uint8Array(8192);
  const start = 0x121c / 2 + 65;
  for (const cell of [start, start + 1, start + 64, start + 65]) kinds[cell] = 0xf1;
  const room = { kinds: () => kinds, doorTypes: Uint16Array.of(0, 24), doorAddresses: Uint16Array.of(0, 0x121c), doorDirections: Uint16Array.of(0, 0) };
  const ways = openWays(room);
  const shutter = ways.find(way => way.cells[0] === 2063);
  expect(shutter?.shutterCells).toHaveLength(2);
  const blank = () => new Float32Array(512 * 512 * 4);
  const scene = { width: 512, height: 512, plan: blank(), surface: blank(), marks: new Uint8Array(512 * 512 * 4),
    highest: 40, land: null, tint: null, lamps: [], panes: null, windows: [], glass: null, added: null, lift: 1 };
  const ready = withOpenWays(scene, ways);
  const cell = shutter?.shutterCells[0] ?? -1;
  const at = ((cell >> 6) * 8 * 512 + (cell % 64) * 8) * 4;
  expect(ready.plan[at]).toBeGreaterThanOrEqual(24);
  expect(ready.plan.slice(at + 8, at + 11)).toEqual(Float32Array.of(3, 12, 36));
  expect(ready.marks[at + 11]).toBe(32);
  expect(ready.marks[at + 3]).toBe(0);
  expect(ready.lamps).toEqual([]);
  room.doorTypes[1] = 28;
  expect(openWays(room)).toEqual([]);
  for (let row = 32; row < 39; row++) kinds.fill(0x80, row * 64 + 15, row * 64 + 17);
  const opened = openWays(room);
  expect(opened).toHaveLength(2);
  expect(opened[0]?.shutterCells).toEqual([]);
  expect(withOpenWays(scene, opened).marks[at + 3]).toBe(64);
});

test('a neighboring room keeps its shading inside the upper half of a moving dungeon viewport', { tags: ['standard'] }, () => {
  const place = { home: [5072, 5392] as const, left: 48, top: 128, fires: [], casts: [] };
  const frame = { places: [place], view: { width: 256, height: 224 } };
  const room = { left: 5120, top: 5120, right: 5632, bottom: 5632 };
  expect(roomScissor(room, frame, { width: 512, height: 448 })).toEqual([0, 224, 512, 224]);
});
