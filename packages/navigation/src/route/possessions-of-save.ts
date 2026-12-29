/* @layer bridge-wasm @kind logic */
import {
  AREAS, CASTLE_PALACES, DOORS_KEPT, FIRST_DOOR_BIT, FIRST_KEY_BIT, NO_KEYS, PALACES, ROOMS, SAVE_AT,
} from './possessions.constants';
import type { Possessions } from './route.type';

type FromSave = Pick<Possessions, 'areaBits' | 'openDoors' | 'keys' | 'bigKeys' | 'stage' | 'rupees' | 'hasFollower'>;

const wordAt = (save: Uint8Array, at: number): number => (save[at] ?? 0) | ((save[at + 1] ?? 0) << 8);

const doorsOf = (save: Uint8Array): Set<string> => {
  const open = new Set<string>();
  for (let room = 0; room < ROOMS; room += 1) {
    const doors = save[room * 2 + 1] ?? 0;
    for (let door = 0; door < DOORS_KEPT; door += 1) if (doors & (FIRST_DOOR_BIT >> door)) open.add(`${room}:${door}`);
  }
  return open;
};

const keyCount = (value: number | undefined): number => (value === undefined || value === NO_KEYS ? 0 : value);

const keysOf = (save: Uint8Array, palaceNow: number | null): Map<number, number> => {
  const keys = new Map(Array.from({ length: PALACES }, (_none, nth) => [nth * 2, keyCount(save[SAVE_AT.keysOf + nth])] as const));
  if (palaceNow === null) return keys;
  const shared = CASTLE_PALACES.includes(palaceNow) ? CASTLE_PALACES : [palaceNow];
  for (const palace of shared) keys.set(palace, keyCount(save[SAVE_AT.keysInHand]));
  return keys;
};

const bigKeysOf = (save: Uint8Array): Set<number> => {
  const held = wordAt(save, SAVE_AT.bigKeys);
  return new Set(Array.from({ length: PALACES }, (_none, nth) => nth * 2).filter((palace) => (held & (FIRST_KEY_BIT >> (palace / 2))) !== 0));
};

const possessionsOfSave = (save: Uint8Array, palaceNow: number | null): FromSave => ({
  areaBits: save.slice(SAVE_AT.areaBits, SAVE_AT.areaBits + AREAS),
  openDoors: doorsOf(save),
  keys: keysOf(save, palaceNow),
  bigKeys: bigKeysOf(save),
  stage: save[SAVE_AT.stage] ?? 0,
  rupees: wordAt(save, SAVE_AT.rupees),
  hasFollower: (save[SAVE_AT.follower] ?? 0) !== 0,
});

export { possessionsOfSave };
