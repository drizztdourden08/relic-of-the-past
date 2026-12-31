/* @layer shared-asset-extraction @kind logic */
import { decodeGbaPacked4bppTile, encodeSnesPlanar4bppTile } from '../../../graphics/gba-native';
import { MENU_PARTS_SHADED_TILE_BYTES, MENU_PARTS_SHADES, MENU_PARTS_TILE_BYTES } from './menu-parts-source.constants';

const fourColourTile = (sheet: Uint8Array, tile: number): Buffer => {
  const shades = decodeGbaPacked4bppTile(sheet, tile * MENU_PARTS_TILE_BYTES).map(colour => MENU_PARTS_SHADES[colour] ?? 0);
  return encodeSnesPlanar4bppTile(shades).subarray(0, MENU_PARTS_SHADED_TILE_BYTES);
};

export { fourColourTile };
