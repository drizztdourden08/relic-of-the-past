/* @layer shared-asset-extraction @kind logic */
import { HEADER_LIGHTS_OUT } from './compile-resources-gba-alttp.constants';
import { hasUnderlay } from './has-underlay';

const hasDarkSheet = (native: number): boolean => hasUnderlay(native) && (native & HEADER_LIGHTS_OUT) !== 0;

export { hasDarkSheet };
