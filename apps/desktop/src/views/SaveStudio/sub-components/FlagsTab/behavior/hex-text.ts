/* @layer renderer-components @kind logic */
import { HEX_RADIX, NIBBLE_BITS } from '../FlagsTab.constants';

/** A value in upper case hex with its prefix, as wide as its bits: 0x043C for a word, 0x20 for a byte. */
const hexText = (value: number, bits: number): string => `0x${value.toString(HEX_RADIX).toUpperCase().padStart(bits / NIBBLE_BITS, '0')}`;

export { hexText };
