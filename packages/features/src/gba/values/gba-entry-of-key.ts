/* @layer shared-features @kind logic */
import type { GbaEntry } from '../gba.type';
import { ENTRY_OF_KEY } from './gba-entry-of-key.constants';

const gbaEntryOfKey = (key: string): GbaEntry | undefined => ENTRY_OF_KEY.get(key);

export { gbaEntryOfKey };
