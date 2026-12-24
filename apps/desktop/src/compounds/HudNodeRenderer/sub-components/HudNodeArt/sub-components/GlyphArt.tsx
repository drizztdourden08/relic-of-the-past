/* @layer renderer-hud @kind component */
import { TILE, resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudGlyph } from '../../../../../composites/HudGlyph';
import { DIMMED_GLYPH_OPACITY } from '../../../HudNodeRenderer.constants';
import type { GlyphArtProps } from '../HudNodeArt.type';
import { SlotGlyphs } from './SlotGlyphs';

const GlyphArt = (props: GlyphArtProps) => {
  const { spec, content, dataScope, pressGlyph, dimmed, scale } = props;
  const { press, pack } = spec;
  const slot = spec.slot === undefined ? undefined : resolveValue(spec.slot, dataScope);
  const source = press ? pressGlyph?.(press, pack) : content.glyph({ ...spec, slot });
  if (!source) return press === 'slot-any' ? <SlotGlyphs content={content} scale={scale} /> : null;
  const held = slot === undefined ? undefined : content.slots[slot];
  const quiet = dimmed || (held?.dimmed ?? false);

  return (
    <HudBox style={{ opacity: quiet ? DIMMED_GLYPH_OPACITY : 1 }}>
      <HudGlyph source={source} scale={scale} size={TILE} />
    </HudBox>
  );
};

export { GlyphArt };
