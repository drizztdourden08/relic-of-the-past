/* @layer renderer-components @kind logic */
import { glyphArtUrl } from '../glyph-art';
import { shortValue } from '../new-node/short-value';
import { typeName } from '../new-node/type-name';
import { SHAPE_NAMES } from '../value-names';
import { BLANK_ART, PLACEHOLDERS, UNKNOWN_ART } from './node-art.constants';
import { spriteLabel } from './sprite-label';
import { spriteUrl } from './sprite-url';
import type { GlyphPack } from '@rotp/input-mapping';
import type { HudElementSpec } from '@rotp/hud';
import type { SpecOf } from '../element-spec.type';
import type { Translate } from '../translate.type';
import type { NodeArt } from './node-art.type';

const glyphArt = (spec: SpecOf<'glyph'>, packs: readonly GlyphPack[], t: Translate): NodeArt => {
  const icon = PLACEHOLDERS.slot ?? BLANK_ART;
  if (spec.slot !== undefined) return { icon, name: t('hud-editing:art.glyph-slot', { slot: shortValue(spec.slot) }) };
  if (!spec.position) return { icon, name: t('hud-editing:label.glyph-entry') };
  return { src: glyphArtUrl(packs, spec.pack, spec.position), icon: UNKNOWN_ART, name: spec.position };
};

const buttonArt = (spec: SpecOf<'button'>, packs: readonly GlyphPack[]): NodeArt => {
  const idle = spec.states.idle;
  const art = idle.from === 'image'
    ? { src: spriteUrl(idle.file), name: spriteLabel(idle.file) }
    : { src: glyphArtUrl(packs, idle.pack, idle.glyph), name: idle.glyph };
  return { ...art, icon: PLACEHOLDERS.button ?? BLANK_ART };
};

const spriteArt = ({ file }: SpecOf<'sprite'>): NodeArt =>
  (typeof file === 'string'
    ? { src: spriteUrl(file), icon: UNKNOWN_ART, name: spriteLabel(file) }
    : { icon: PLACEHOLDERS.picture ?? BLANK_ART, name: file.name });

const specArt = (spec: HudElementSpec, packs: readonly GlyphPack[], t: Translate): NodeArt => {
  const icon = PLACEHOLDERS[spec.type] ?? BLANK_ART;
  if (spec.type === 'sprite') return spriteArt(spec);
  if (spec.type === 'glyph') return glyphArt(spec, packs, t);
  if (spec.type === 'button') return buttonArt(spec, packs);
  if (spec.type === 'shape') return { icon: spec.shape === 'heart' ? 'heart' : 'square', name: t(SHAPE_NAMES[spec.shape]) };
  if (spec.type === 'slot') return { icon, name: t('hud-editing:label.slot', { index: shortValue(spec.index) }) };
  return { icon, name: spec.type === 'part' ? spec.name : typeName(t, spec.type) };
};

export { specArt };
