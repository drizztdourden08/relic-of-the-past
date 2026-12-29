/* @layer renderer-hud @kind component */
import { TILE, resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudGlyph } from '../../../../../composites/HudGlyph';
import { HudGlyphCap } from '../../../../../composites/HudGlyphCap';
import { DIMMED_GLYPH_OPACITY } from '../../../HudNodeRenderer.constants';
import type { GlyphArtProps } from '../HudNodeArt.type';
import { capLook } from '../behavior/cap-look';
import { isGlyphQuiet } from '../behavior/is-glyph-quiet';
import { DpadArt } from './DpadArt';
import { SlotGlyphs } from './SlotGlyphs';

const GlyphArt = (props: GlyphArtProps) => {
  const { spec, content, dataScope, pressGlyph, dimmed, scale } = props;
  const { press, pack, cap } = spec;
  if (spec.live) return <DpadArt content={content} dataScope={dataScope} scale={scale} />;
  const slot = spec.slot === undefined ? undefined : resolveValue(spec.slot, dataScope);
  const source = press ? pressGlyph?.(press, pack) : content.glyph({ ...spec, slot });
  if (!source) return press === 'slot-any' ? <SlotGlyphs content={content} scale={scale} /> : null;

  if (cap) {
    return <HudGlyphCap source={source} scale={scale} size={TILE} look={capLook({ cap, spec, content, dataScope, slot, source })} />;
  }
  return (
    <HudBox style={{ opacity: isGlyphQuiet(slot, { content, dimmed }) ? DIMMED_GLYPH_OPACITY : 1 }}>
      <HudGlyph source={source} scale={scale} size={TILE} />
    </HudBox>
  );
};

export { GlyphArt };
