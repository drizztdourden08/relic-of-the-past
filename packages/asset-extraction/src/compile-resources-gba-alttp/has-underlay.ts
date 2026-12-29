/* @layer shared-asset-extraction @kind logic */
import { DESIGNATION_SHIFT, UNDERLAY_LAYER_DESIGNATION } from './compile-resources-gba-alttp.constants';

const hasUnderlay = (native: number): boolean => native >> DESIGNATION_SHIFT === UNDERLAY_LAYER_DESIGNATION;

export { hasUnderlay };
