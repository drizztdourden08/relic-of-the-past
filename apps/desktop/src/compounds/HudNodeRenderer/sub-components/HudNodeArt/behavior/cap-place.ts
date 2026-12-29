/* @layer renderer-hud @kind logic */
import type { GlyphSource } from '@rotp/input-mapping';
import { CAP_POSITIONS } from './cap-look.constants';
import type { CapArgs } from './cap-look.type';

const nameOf = (source: GlyphSource): string => (source.kind === 'built-in' ? source.assetPath : source.fileKey);

const capPlace = ({ spec, content, slot, source }: CapArgs): string | null => {
  if (slot !== undefined) return content.controls?.slots.find((held) => held.slot === slot)?.at ?? null;
  if (spec.position !== undefined) return spec.position;
  return CAP_POSITIONS.find((position) => {
    const drawn = content.glyph({ type: 'glyph', position });
    return drawn !== null && nameOf(drawn) === nameOf(source);
  }) ?? null;
};

export { capPlace };
