/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE, ROOM_FLAGS_BASE, fieldById, fixBlockChecksum, writeField } from '@rotp/game-core';
import { planPreset } from '../save-edit/presets';
import type { PresetRequest } from '../save-edit/presets';
import { applyWrites } from '../save-edit/writers';
import { LAST_PALACE, OPEN_AREAS, OPEN_FIELDS, OPEN_ROOM_BITS, ROOMS_LEFT_SHUT, ROOM_COUNT } from './open-world.constants';
import { FIELDS_OF_ITEM, ROUND_ITEMS } from './round-items.constants';

const applyPreset = (block: Uint8Array, request: Omit<PresetRequest, 'block' | 'mode'>): void => {
  applyWrites(block, planPreset({ ...request, mode: 'as-played', block }).change.writes);
};

const openRooms = (block: Uint8Array): void => {
  const view = new DataView(block.buffer, block.byteOffset, block.byteLength);
  const change = (room: number, turn: (word: number) => number): void => {
    const at = ROOM_FLAGS_BASE + room * Uint16Array.BYTES_PER_ELEMENT;
    view.setUint16(at, turn(view.getUint16(at, true)), true);
  };
  for (let room = 0; room < ROOM_COUNT; room += 1) change(room, (word) => word | OPEN_ROOM_BITS);
  for (const { room, bits } of ROOMS_LEFT_SHUT) change(room, (word) => word & ~bits);
};

const openAreas = (block: Uint8Array): void => {
  for (const { bits, areas } of OPEN_AREAS) {
    for (const area of areas) block[OW_EVENT_BASE + area] = (block[OW_EVENT_BASE + area] ?? 0) | bits;
  }
};

const setFields = (block: Uint8Array): void => {
  for (const [fieldId, value] of OPEN_FIELDS) {
    const field = fieldById(fieldId);
    if (field !== null) applyWrites(block, writeField(block, field, value));
  }
};

const leaveOut = (block: Uint8Array, items: readonly string[]): void => {
  for (const item of ROUND_ITEMS) {
    if (items.includes(item)) continue;
    for (const fieldId of FIELDS_OF_ITEM[item]) {
      const field = fieldById(fieldId);
      if (field !== null) applyWrites(block, writeField(block, field, 0));
    }
  }
};

const openWorldBlock = (file: Uint8Array, items: readonly string[] | 'all' = 'all'): Uint8Array => {
  const block = file.slice();
  applyPreset(block, { target: { kind: 'dungeon-done', dungeonId: LAST_PALACE }, start: 'empty' });
  applyPreset(block, { target: { kind: 'loadout', loadoutId: 'every-item' } });
  openRooms(block);
  openAreas(block);
  setFields(block);
  if (items !== 'all') leaveOut(block, items);
  fixBlockChecksum(block);
  return block;
};

export { openWorldBlock };
