/* @layer renderer-components @kind logic */
import { WRAM_BASE, WRAM_DIGITS } from '../RawTab.constants';
import { hexValue } from './hex-value';

const wramAddress = (offset: number): string => `0x${hexValue(WRAM_BASE + offset, WRAM_DIGITS)}`;

export { wramAddress };
