/* @layer shared-features @kind constants */
import { GBA_ENTRIES } from '../gba-entries.constants';
import type { GbaEntry } from '../gba.type';
import { gbaKeyOf } from './gba-key-of';

const ENTRY_OF_KEY: ReadonlyMap<string, GbaEntry> = new Map(GBA_ENTRIES.map((entry) => [gbaKeyOf(entry), entry]));

export { ENTRY_OF_KEY };
