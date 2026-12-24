/* @layer renderer-components @kind logic */
import { HEX_RADIX, OFFSET_DIGITS } from '../SaveStudio.constants';

const hexOffset = (offset: number): string => `+0x${offset.toString(HEX_RADIX).toUpperCase().padStart(OFFSET_DIGITS, '0')}`;

export { hexOffset };
