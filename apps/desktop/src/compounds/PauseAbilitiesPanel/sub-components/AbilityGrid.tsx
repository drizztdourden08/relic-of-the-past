/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import {
  ABILITY_GRID, GRID_COLS, GRID_COLUMNS, GRID_INSET, LEVELLED_ABILITY, WORD_GRID_COLS,
} from '../PauseAbilitiesPanel.constants';
import type { AbilityGridProps } from '../PauseAbilitiesPanel.type';
import { AbilityCell } from './AbilityCell';

const AbilityGrid = ({ abilityFlags, abilityWords, liftLevel, inset = GRID_INSET, tile, spritesBase }: AbilityGridProps) => (
  <HudBox style={{
    position: 'absolute',
    top: tile * 2 / 3,
    left: tile * inset,
    width: tile * (abilityWords ? WORD_GRID_COLS : GRID_COLS),
    display: 'grid',
    gridTemplateColumns: `repeat(${GRID_COLUMNS}, 1fr)`,
    gridTemplateRows: 'repeat(2, 1fr)',
    height: tile * 4,
  }}>
    {ABILITY_GRID.map(({ id, label, bit }) => (
      <AbilityCell
        key={id}
        label={label}
        word={abilityWords?.[id]}
        levelled={id === LEVELLED_ABILITY}
        owned={(abilityFlags & (1 << bit)) !== 0}
        liftLevel={liftLevel}
        tile={tile}
        spritesBase={spritesBase}
      />
    ))}
  </HudBox>
);

export { AbilityGrid };
