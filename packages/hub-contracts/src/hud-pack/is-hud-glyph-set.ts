/* @layer shared-storage @kind logic */
import { isRecord } from '../validation/is-record';
import { GLYPH_POSITION_RE, HUD_PACK_TEXT_LIMITS, PACK_KEY_RE, PICTURE_NAME_RE } from './hud-pack.constants';
import type { HudPackGlyphSet } from './hud-pack.type';

const isPicture = ([position, file]: [string, unknown]): boolean =>
  GLYPH_POSITION_RE.test(position) && typeof file === 'string' && PICTURE_NAME_RE.test(file);

const isHudGlyphSet = (value: unknown): value is HudPackGlyphSet => {
  if (!isRecord(value) || !isRecord(value.pictures)) return false;
  const { id, name, fallbackPack, pictures } = value;
  return typeof id === 'string' && PACK_KEY_RE.test(id)
    && typeof name === 'string' && name.length <= HUD_PACK_TEXT_LIMITS.short
    && typeof fallbackPack === 'string' && PACK_KEY_RE.test(fallbackPack)
    && Object.entries(pictures).every(isPicture);
};

export { isHudGlyphSet };
