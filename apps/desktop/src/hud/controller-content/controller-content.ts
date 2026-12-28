/* @layer renderer-lib @kind logic */
import { GAMECUBE_FAMILY } from '@drizztdourden08/brock-input';
import { AUTO_PACK_ID, positionOfBinding } from '@rotp/input-mapping';
import type { HudGlyphPosition } from '@rotp/hud';
import type { HudControllerContent } from '@app/compounds/HudNodeRenderer';
import { glyphUrlOf } from '@app/hud-layout-editing/glyph-art/glyph-url-of';
import { getButtonIconUrl } from '@app/input/button-icons/get-button-icon-url';
import { padGlyphKey, padPartsOf } from '@app/input/pad-art';
import type { PadLook } from '@app/input/pad-art';
import { LOOK_LACKS } from './controller-content.constants';
import type { ControllerContentArgs } from './controller-content.type';
import { controllerLook } from './controller-look';

const ownGlyph = (look: PadLook, position: string): string | null => {
  const icon = look === 'gamecube' ? { ...GAMECUBE_FAMILY.axisIcons, ...GAMECUBE_FAMILY.buttonIcons }[position as 'SOUTH'] : undefined;
  return getButtonIconUrl(padGlyphKey(look, position, icon ?? ''));
};

const controllerContent = ({ slots, family, packId, glyph }: ControllerContentArgs): HudControllerContent => {
  const look = controllerLook(slots, family);
  const positions = Object.fromEntries(slots.map(({ index, position, binding }) => [index, position ?? positionOfBinding(binding)]));
  const keys = slots.flatMap(({ binding }) => (binding.type === 'keyboard' ? [binding.code] : []));
  const packGlyph = (position: string): string => glyphUrlOf(glyph({ type: 'glyph', position: position as HudGlyphPosition })) ?? '';
  const parts = look === 'keyboard' ? [] : padPartsOf({
    look,
    has: (position) => !LOOK_LACKS[look]?.includes(position),
    glyphOf: (position) => (packId === AUTO_PACK_ID ? ownGlyph(look, position) : null) ?? packGlyph(position),
    nameOf: (position) => position,
  });
  return { look, parts, positions, keys };
};

export { controllerContent };
