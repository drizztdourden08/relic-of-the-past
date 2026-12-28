/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { HudImage } from '../../primitives/HudImage';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { GLYPH_SIZE, PauseText } from '../../composites/PauseText';
import { MISSING_PART, PANEL_COLS, PANEL_ROWS, PART_COLS, PART_COLORS, PARTS_TOP } from './PauseSwordPartsPanel.constants';
import type { PauseSwordPartsPanelProps } from './PauseSwordPartsPanel.type';

const PauseSwordPartsPanel = ({ parts, heading, scale, spritesBase, className }: PauseSwordPartsPanelProps) => {
  const tile = GLYPH_SIZE * scale;
  const size = PART_COLS * tile;

  return (
    <PauseBorderBox color="yellow" cols={PANEL_COLS} rows={PANEL_ROWS} scale={scale} spritesBase={spritesBase} className={className}>
      <PauseText text={heading} scale={scale} fit={PANEL_COLS * GLYPH_SIZE} spritesBase={spritesBase} />

      {PART_COLORS.map((color, index) => (
        <HudBox key={color} style={{ position: 'absolute', left: index * size, top: PARTS_TOP * tile }}>
          <HudImage
            src={`${spritesBase}palace-sword-${(parts & (1 << index)) === 0 ? MISSING_PART : color}.png`}
            width={size} height={size} block pixelated
          />
        </HudBox>
      ))}
    </PauseBorderBox>
  );
};

export { PauseSwordPartsPanel };
