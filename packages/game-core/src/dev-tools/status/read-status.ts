/* @layer bridge-wasm @kind logic */
import { devMemory } from '../dev-memory';
import type { DevCore } from '../dev-tools.type';
import type { StatusEntry, StatusValue } from './status.type';

/** Reads one status entry from the save block of the file in play. */
const readStatus = (core: DevCore, { name, offset, width, mask, about }: StatusEntry): StatusValue => {
  const stored = devMemory.read(core, 'save', offset, width);
  const value = mask === undefined ? stored : Number((stored & mask) !== 0);
  return { name, value, hex: `0x${value.toString(16)}`, offset, width, about };
};

export { readStatus };
