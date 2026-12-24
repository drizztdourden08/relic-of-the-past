/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { LEGEND_HEIGHT, LEGEND_LEFT_RESERVE, LEGEND_PLATE, STACKED_HEIGHT } from './PauseNavLegend.constants';
import { legendFit } from './behavior/legend-fit';
import { LegendLine } from './sub-components/LegendLine';
import type { PauseNavLegendProps } from './PauseNavLegend.type';

const PauseNavLegend = (props: PauseNavLegendProps) => {
  const { entries, width, scale, spritesBase } = props;

  const px = (n: number): number => n * scale;
  const { lines, pairGap, glyph } = legendFit(entries, width);

  return (
    <HudBox className="pause-legend" style={{
      width: px(width),
      height: px(lines.length > 1 ? STACKED_HEIGHT : LEGEND_HEIGHT),
      boxSizing: 'border-box',
      paddingLeft: px(LEGEND_LEFT_RESERVE),
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      background: LEGEND_PLATE,
    }}>
      {lines.map((line, index) => (
        <LegendLine key={index} entries={line} pairGap={pairGap} glyph={glyph} scale={scale} spritesBase={spritesBase} />
      ))}
    </HudBox>
  );
};

export { PauseNavLegend };
