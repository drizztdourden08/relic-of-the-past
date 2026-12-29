/* @layer renderer-lib @kind logic */
import type { PackedSet } from './stream-stores.type';

const isPackedSet = (value: unknown): value is PackedSet =>
  typeof value === 'object' && value !== null && Object.keys(value).length === 1 && Array.isArray((value as Partial<PackedSet>).set);

const packValue = {
  pack: (value: unknown): unknown => (value instanceof Set ? { set: [...value] } : value),
  unpack: (value: unknown): unknown => (isPackedSet(value) ? new Set(value.set) : value),
};

export { packValue };
