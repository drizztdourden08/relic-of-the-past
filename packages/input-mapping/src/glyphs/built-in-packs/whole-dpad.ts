/* @layer shared-input @kind logic */
import { glyphAssetPath } from '../glyph-asset-paths';
import { builtInGlyphSource } from './built-in-glyph-source';
import { DPAD_ICON_KEYS } from './built-in-pack-art.constants';
import type { GlyphPack } from '../../types/glyph-pack';

const wholeDpad = (packId: string): Pick<GlyphPack, 'dpad'> => {
  const iconKey = DPAD_ICON_KEYS[packId];
  const assetPath = iconKey ? glyphAssetPath(iconKey) : null;
  return assetPath ? { dpad: builtInGlyphSource(assetPath) } : {};
};

export { wholeDpad };
