/* @layer shared-features @kind logic */
import { GBA_ENTRIES } from '../gba-entries.constants';
import type { GbaEntry } from '../gba.type';
import { gbaKeyOf } from './gba-key-of';

const ENTRY_OF_KEY: ReadonlyMap<string, GbaEntry> = new Map(GBA_ENTRIES.map((entry) => [gbaKeyOf(entry), entry]));

const gbaEntryOfKey = (key: string): GbaEntry | undefined => ENTRY_OF_KEY.get(key);

export { gbaEntryOfKey };
