/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import {
  AREAS, CASTLE_PALACES, DOORS_KEPT, FIRST_DOOR_BIT, FIRST_KEY_BIT, NO_KEYS, PALACE_IDS, ROOMS, SAVE_AT,
} from './possessions.constants';
import type { PossessionsOfSave } from './possessions-of-save.type';

const wordAt = (save: Uint8Array, at: number): number => valueAt(save, at) | (valueAt(save, at + 1) << 8);

const doorsOf = (save: Uint8Array): Set<string> => {
  const open = new Set<string>();
  for (let room = 0; room < ROOMS; room += 1) {
    const doors = valueAt(save, room * 2 + 1);
    for (let door = 0; door < DOORS_KEPT; door += 1) if (doors & (FIRST_DOOR_BIT >> door)) open.add(`${room}:${door}`);
  }
  return open;
};

const keyCount = (save: Uint8Array, at: number): number => valueAt(save, at) % NO_KEYS;

const keysOf = (save: Uint8Array, palaceNow: number | null): Map<number, number> => {
  const keys = new Map(PALACE_IDS.map((palace, nth) => [palace, keyCount(save, SAVE_AT.keysOf + nth)]));
  if (palaceNow === null) return keys;
  const shared = CASTLE_PALACES.includes(palaceNow) ? CASTLE_PALACES : [palaceNow];
  for (const palace of shared) keys.set(palace, keyCount(save, SAVE_AT.keysInHand));
  return keys;
};

const bigKeysOf = (save: Uint8Array): Set<number> => {
  const held = wordAt(save, SAVE_AT.bigKeys);
  return new Set(PALACE_IDS.filter((_palace, nth) => (held & (FIRST_KEY_BIT >> nth)) !== 0));
};

const possessionsOfSave = (save: Uint8Array, palaceNow: number | null): PossessionsOfSave => ({
  areaBits: save.slice(SAVE_AT.areaBits, SAVE_AT.areaBits + AREAS),
  openDoors: doorsOf(save),
  keys: keysOf(save, palaceNow),
  bigKeys: bigKeysOf(save),
  stage: valueAt(save, SAVE_AT.stage),
  rupees: wordAt(save, SAVE_AT.rupees),
  hasFollower: valueAt(save, SAVE_AT.follower) !== 0,
});

export { possessionsOfSave };
