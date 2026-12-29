/* @layer shared-asset-extraction @kind logic */
import {
  DARK_MASK_FLAG,
  DESIGNATION_SHIFT,
  HEADER_LIGHTS_OUT,
  LAYER_FLAGS_KEPT,
  OPAQUE_LAYER_DESIGNATION,
  TRANSLUCENT_LAYER_DESIGNATION,
  UNDERLAY_LAYER_DESIGNATION,
} from './compile-resources-gba-alttp.constants';

const hasUnderlay = (native: number): boolean => native >> DESIGNATION_SHIFT === UNDERLAY_LAYER_DESIGNATION;

const isDark = (native: number): boolean => (native & HEADER_LIGHTS_OUT) !== 0;

const designationFor = (native: number, water: boolean): number => {
  if (water) return TRANSLUCENT_LAYER_DESIGNATION;
  return hasUnderlay(native) && !isDark(native) ? UNDERLAY_LAYER_DESIGNATION : OPAQUE_LAYER_DESIGNATION;
};

const hasDarkSheet = (native: number): boolean => hasUnderlay(native) && isDark(native);

const engineLayerByte = (native: number, water: boolean): number => {
  const darkMask = !water && hasDarkSheet(native);
  const flags = (native & LAYER_FLAGS_KEPT) | (darkMask ? DARK_MASK_FLAG : 0);
  return flags | (designationFor(native, water) << DESIGNATION_SHIFT);
};

export { engineLayerByte, hasDarkSheet };
