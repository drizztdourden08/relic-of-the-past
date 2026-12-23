/* @layer renderer-components @kind logic */
import { HEX_RADIX } from '../HexGrid.constants';

/** A number in upper case hex, padded to digits. */
const hexText = (value: number, digits: number): string => value.toString(HEX_RADIX).toUpperCase().padStart(digits, '0');

export { hexText };
