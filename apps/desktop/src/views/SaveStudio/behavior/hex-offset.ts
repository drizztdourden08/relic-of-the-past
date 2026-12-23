/* @layer renderer-components @kind logic */
import { HEX_RADIX, OFFSET_DIGITS } from '../SaveStudio.constants';

/** A block offset the way the Raw tab writes it: +0x359. */
const hexOffset = (offset: number): string => `+0x${offset.toString(HEX_RADIX).toUpperCase().padStart(OFFSET_DIGITS, '0')}`;

export { hexOffset };
