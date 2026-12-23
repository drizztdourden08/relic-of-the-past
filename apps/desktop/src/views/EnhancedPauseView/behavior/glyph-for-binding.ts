/* @layer renderer-hud @kind logic */
import { keyboardGlyphPath, positionOfBinding, resolveGlyph } from '@rotp/input-mapping';
import type { DeviceFamily, InputBinding } from '@rotp/game-data';
import type { GlyphPack, GlyphSource, SdlPosition } from '@rotp/input-mapping';
import { STICK_OF_AXIS } from '../EnhancedPauseView.constants';

const positionFor = (binding: InputBinding): SdlPosition | null => {
  const claimed = positionOfBinding(binding);
  if (claimed) return claimed;
  return binding.type === 'gamepad-axis' ? (STICK_OF_AXIS[binding.axisIndex] ?? null) : null;
};

const glyphForBinding = (
  binding: InputBinding,
  pack: string,
  family: DeviceFamily,
  packs: readonly GlyphPack[],
): GlyphSource | null => {
  if (binding.type === 'keyboard') {
    const path = keyboardGlyphPath(binding.code);
    return path ? { kind: 'built-in', assetPath: path } : null;
  }
  const position = positionFor(binding);
  return position ? resolveGlyph(pack, position, family, packs) : null;
};

export { glyphForBinding };
