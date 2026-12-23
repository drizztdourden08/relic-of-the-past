/* @layer renderer-components @kind logic */
import { HEX_RADIX, NIBBLE_BITS } from '../BitGrid.constants';

/** A mask in upper case hex, as wide as the value it belongs to: 0800 in a word, 20 in a byte. */
const maskText = (mask: number, bits: number): string => mask.toString(HEX_RADIX).toUpperCase().padStart(Math.ceil(bits / NIBBLE_BITS), '0');

export { maskText };
