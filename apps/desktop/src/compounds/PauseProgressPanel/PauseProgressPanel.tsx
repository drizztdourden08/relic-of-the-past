/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { PauseHeading } from '../../composites/PauseHeading';
import { GLYPH_SIZE } from '../../composites/PauseText';
import { PausePendantIcon } from '../../composites/PausePendantIcon';
import { PauseCrystalIcon } from '../../composites/PauseCrystalIcon';
import { CRYSTAL_POSITIONS } from './PauseProgressPanel.constants';
import type { PauseProgressPanelProps } from './PauseProgressPanel.type';

const PauseProgressPanel = (props: PauseProgressPanelProps) => {
  const { pendants, crystals, showCrystals, headings, headingOnFrame, scale, spritesBase, className } = props;
  const tile = 8 * scale;
  const innerCols = 8;
  const innerRows = 7;

  if (showCrystals) {
    return (
      <PauseBorderBox color="yellow" cols={innerCols} rows={innerRows} scale={scale} spritesBase={spritesBase} className={className}>
        <PauseHeading
          name="crystals" tiles={5} word={headings?.crystals} fit={innerCols * GLYPH_SIZE} isOnFrame={headingOnFrame}
          scale={scale} spritesBase={spritesBase}
        />

        {CRYSTAL_POSITIONS.map((pos, idx) => (
          <HudBox key={idx} style={{
            position: 'absolute',
            left: pos.x * tile,
            top: pos.y * tile,
          }}>
            <PauseCrystalIcon
              filled={Boolean(crystals & (1 << idx))}
              scale={scale}
              spritesBase={spritesBase}
            />
          </HudBox>
        ))}
      </PauseBorderBox>
    );
  }

  return (
    <PauseBorderBox color="yellow" cols={innerCols} rows={innerRows} scale={scale} spritesBase={spritesBase} className={className}>
      <PauseHeading
        name="pendants" tiles={5} word={headings?.pendants} fit={innerCols * GLYPH_SIZE} isOnFrame={headingOnFrame}
        scale={scale} spritesBase={spritesBase}
      />

      <HudBox style={{ position: 'absolute', left: 3 * tile, top: 2 * tile }}>
        <PausePendantIcon
          variant={(pendants & 4) ? 'green' : 'empty'}
          scale={scale}
          spritesBase={spritesBase}
        />
      </HudBox>

      <HudBox style={{ position: 'absolute', left: tile, top: 5 * tile }}>
        <PausePendantIcon
          variant={(pendants & 2) ? 'blue' : 'empty'}
          scale={scale}
          spritesBase={spritesBase}
        />
      </HudBox>

      <HudBox style={{ position: 'absolute', left: 5 * tile, top: 5 * tile }}>
        <PausePendantIcon
          variant={(pendants & 1) ? 'red' : 'empty'}
          scale={scale}
          spritesBase={spritesBase}
        />
      </HudBox>
    </PauseBorderBox>
  );
};

export { PauseProgressPanel };
