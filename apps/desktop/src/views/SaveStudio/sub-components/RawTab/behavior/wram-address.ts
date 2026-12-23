/* @layer renderer-components @kind logic */
import { WRAM_BASE, WRAM_DIGITS } from '../RawTab.constants';
import { hexValue } from './hex-value';

/** Where a byte of the save file sits in the game's work memory while the file is played: 0x7EF359. */
const wramAddress = (offset: number): string => `0x${hexValue(WRAM_BASE + offset, WRAM_DIGITS)}`;

export { wramAddress };
