/* @layer renderer-hud @kind component */
import { ASSIGNMENT_HOLD_MS } from '@app/input/menu-presses';
import './GlyphArt.css';
import { ProgressRing } from '../../../../../primitives/ProgressRing';
import { TILE, resolveValue } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudGlyph } from '../../../../../composites/HudGlyph';
import { DIMMED_GLYPH_OPACITY } from '../../../HudNodeRenderer.constants';
import type { GlyphArtProps } from '../HudNodeArt.type';
import { isGlyphQuiet } from '../behavior/is-glyph-quiet';
import { DpadArt } from './DpadArt';
import { SlotGlyphs } from './SlotGlyphs';

const GlyphArt = (props: GlyphArtProps) => {
  const { spec, content, dataScope, pressGlyph, dimmed, scale } = props;
  const { press, pack } = spec;
  if (spec.live) return <DpadArt content={content} dataScope={dataScope} scale={scale} />;
  const slot = spec.slot === undefined ? undefined : resolveValue(spec.slot, dataScope);
  const source = press ? pressGlyph?.(press, pack) : content.glyph({ ...spec, slot });
  if (!source) return press === 'slot-any' ? <SlotGlyphs content={content} scale={scale} /> : null;

  return (
    <HudBox style={{ position: 'relative', width: TILE * scale, height: TILE * scale, opacity: isGlyphQuiet(slot, { content, dimmed }) ? DIMMED_GLYPH_OPACITY : 1 }}>
      <HudGlyph source={source} scale={scale} size={TILE} />
      {slot === dataScope.assigning_slot && Boolean(slot) && (
        <ProgressRing progress={0} size={TILE * scale * 1.24} durationMs={ASSIGNMENT_HOLD_MS}
          className="hud-assignment-arc" />
      )}
    </HudBox>
  );
};

export { GlyphArt };
