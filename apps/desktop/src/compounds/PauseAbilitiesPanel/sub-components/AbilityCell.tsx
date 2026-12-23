/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { HudImage } from '../../../primitives/HudImage';
import { GLYPH_SIZE, PauseText } from '../../../composites/PauseText';
import { GRID_COLS, GRID_COLUMNS } from '../PauseAbilitiesPanel.constants';
import type { AbilityCellProps } from '../PauseAbilitiesPanel.type';
import './AbilityCell.css';

const CELL_FIT = Math.floor((GRID_COLS / GRID_COLUMNS) * GLYPH_SIZE);

const AbilityCell = ({ label, word, levelled, owned, liftLevel, tile, spritesBase }: AbilityCellProps) => (
  <HudBox className="pause-ability-cell">
    {owned && !word && label.split('').map((ch, i) => (
      <HudImage
        key={i}
        src={`${spritesBase}font-letter-${ch.toLowerCase()}.png`}
        width={tile}
        height={tile}
        block
        pixelated
      />
    ))}
    {owned && word && (
      <PauseText
        text={word}
        scale={tile / GLYPH_SIZE}
        fit={levelled ? CELL_FIT - GLYPH_SIZE : CELL_FIT}
        spritesBase={spritesBase}
      />
    )}
    {owned && levelled && (
      <HudImage
        src={`${spritesBase}font-level-${liftLevel}.png`}
        width={tile}
        height={tile}
        block
        pixelated
      />
    )}
  </HudBox>
);

export { AbilityCell };
