/* @layer renderer-components @kind logic */
import { HEX_RADIX } from '../../../SaveStudio.constants';

const hexValue = (value: number, digits: number): string => value.toString(HEX_RADIX).toUpperCase().padStart(digits, '0');

export { hexValue };
