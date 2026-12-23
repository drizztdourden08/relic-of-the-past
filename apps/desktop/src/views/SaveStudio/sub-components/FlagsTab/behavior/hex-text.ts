/* @layer renderer-components @kind logic */
import { HEX_RADIX, NIBBLE_BITS } from '../FlagsTab.constants';

const hexText = (value: number, bits: number): string => `0x${value.toString(HEX_RADIX).toUpperCase().padStart(bits / NIBBLE_BITS, '0')}`;

export { hexText };
