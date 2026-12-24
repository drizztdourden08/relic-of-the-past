/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { HudGlyph } from '../../../composites/HudGlyph';
import { PauseText } from '../../../composites/PauseText';
import { GLYPH_GAP, LEGEND_TEXT } from '../PauseNavLegend.constants';
import type { LegendLineProps } from '../PauseNavLegend.type';

const LegendLine = ({ entries, pairGap, glyph, scale, spritesBase }: LegendLineProps) => (
  <HudBox style={{ display: 'flex', alignItems: 'center', gap: pairGap * scale }}>
    {entries.map((entry) => (
      <HudBox key={entry.id} style={{ display: 'flex', alignItems: 'center', gap: GLYPH_GAP * scale }}>
        {entry.glyphs.length > 0
          ? entry.glyphs.map((source, index) => (
            <HudGlyph key={index} source={source} scale={scale} size={glyph} />
          ))
          : <PauseText text={entry.fallback} scale={scale} size={LEGEND_TEXT} spritesBase={spritesBase} />}
        <PauseText text={entry.verb} scale={scale} size={LEGEND_TEXT} dim spritesBase={spritesBase} />
      </HudBox>
    ))}
  </HudBox>
);

export { LegendLine };
