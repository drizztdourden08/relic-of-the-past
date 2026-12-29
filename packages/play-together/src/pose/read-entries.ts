/* @layer shared-together @kind logic */
import { ENTRIES_AT, ENTRY_BYTES } from './pose.constants';
import type { PoseEntry } from './pose.type';

const LARGE = 1;
const NINTH_BIT = 2;

const readEntries = (view: DataView, count: number): PoseEntry[] | null => {
  const entries: PoseEntry[] = [];
  for (let at = ENTRIES_AT; entries.length < count; at += ENTRY_BYTES) {
    const size = view.getUint8(at + 4);
    if (size > (LARGE | NINTH_BIT)) return null;
    entries.push({
      dx: view.getInt8(at),
      dy: view.getUint8(at + 1) - ((size & NINTH_BIT) === 0 ? 0 : 0x100),
      tile: view.getUint8(at + 2),
      attr: view.getUint8(at + 3) & 0xfe,
      large: (size & LARGE) !== 0,
    });
  }
  return entries;
};

export { readEntries };
