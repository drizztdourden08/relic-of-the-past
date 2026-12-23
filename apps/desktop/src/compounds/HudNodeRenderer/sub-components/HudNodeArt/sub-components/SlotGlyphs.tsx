/* @layer renderer-hud @kind component */
import { TILE } from '@rotp/hud';
import { HudBox } from '../../../../../primitives/HudBox';
import { HudGlyph } from '../../../../../composites/HudGlyph';
import type { SlotGlyphsProps } from '../HudNodeArt.type';

const SlotGlyphs = ({ content, scale }: SlotGlyphsProps) => {
  const sources = Object.keys(content.slots)
    .map((slot) => content.glyph({ type: 'glyph', slot: Number(slot) }))
    .filter((source) => source !== null);
  const across = Math.ceil(Math.sqrt(sources.length));
  if (!across) return null;

  return (
    <HudBox style={{ width: TILE * scale, display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {sources.map((source, index) => <HudGlyph key={index} source={source} scale={scale} size={TILE / across} />)}
    </HudBox>
  );
};

export { SlotGlyphs };
