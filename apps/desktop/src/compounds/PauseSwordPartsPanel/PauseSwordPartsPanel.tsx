/* @layer renderer-hud @kind component */
import { HudBox } from '../../primitives/HudBox';
import { HudImage } from '../../primitives/HudImage';
import { PauseBorderBox } from '../../primitives/PauseBorderBox';
import { GLYPH_SIZE, PauseText } from '../../composites/PauseText';
import { MISSING_PART, PANEL_COLS, PANEL_ROWS, PART_COLS, PART_COLORS } from './PauseSwordPartsPanel.constants';
import type { PauseSwordPartsPanelProps } from './PauseSwordPartsPanel.type';
import './PauseSwordPartsPanel.css';

const PauseSwordPartsPanel = ({ parts, heading, scale, spritesBase, className }: PauseSwordPartsPanelProps) => {
  const size = PART_COLS * GLYPH_SIZE * scale;

  return (
    <PauseBorderBox color="yellow" cols={PANEL_COLS} rows={PANEL_ROWS} scale={scale} spritesBase={spritesBase} className={className}>
      <PauseText text={heading} scale={scale} fit={PANEL_COLS * GLYPH_SIZE} spritesBase={spritesBase} />

      <HudBox className="pause-sword-parts">
        {PART_COLORS.map((color, index) => (
          <HudImage
            key={color}
            src={`${spritesBase}palace-sword-${(parts & (1 << index)) === 0 ? MISSING_PART : color}.png`}
            width={size} height={size} block pixelated
          />
        ))}
      </HudBox>
    </PauseBorderBox>
  );
};

export { PauseSwordPartsPanel };
