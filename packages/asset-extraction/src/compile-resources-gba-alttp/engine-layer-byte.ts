/* @layer shared-asset-extraction @kind logic */
import {
  DARK_MASK_FLAG,
  DESIGNATION_SHIFT,
  LAYER_FLAGS_KEPT,
  OPAQUE_LAYER_DESIGNATION,
  TRANSLUCENT_LAYER_DESIGNATION,
  UNDERLAY_LAYER_DESIGNATION,
} from './compile-resources-gba-alttp.constants';
import { hasDarkSheet } from './has-dark-sheet';
import { hasUnderlay } from './has-underlay';

const designationFor = (native: number, water: boolean): number => {
  if (water) return TRANSLUCENT_LAYER_DESIGNATION;
  return hasUnderlay(native) && !hasDarkSheet(native) ? UNDERLAY_LAYER_DESIGNATION : OPAQUE_LAYER_DESIGNATION;
};

const engineLayerByte = (native: number, water: boolean): number => {
  const darkMask = !water && hasDarkSheet(native);
  const flags = (native & LAYER_FLAGS_KEPT) | (darkMask ? DARK_MASK_FLAG : 0);
  return flags | (designationFor(native, water) << DESIGNATION_SHIFT);
};

export { engineLayerByte };
