/* @layer renderer-components @kind logic */
import { HEX_RADIX } from '../../../SaveStudio.constants';

/** A number in upper case hex, padded to digits: 07, 00D6. */
const hexValue = (value: number, digits: number): string => value.toString(HEX_RADIX).toUpperCase().padStart(digits, '0');

export { hexValue };
