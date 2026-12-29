/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Grid } from '@drizztdourden08/tessera/primitives';
import { levelsOf } from './behavior/levels-of';
import { useCardArrows } from './behavior/useCardArrows';
import { CARD_MIN_WIDTH } from './FlyingTilesPicker.constants';
import type { FlyingTilesPickerProps } from './FlyingTilesPicker.type';
import { FlyingTilesCard } from './sub-components/FlyingTilesCard';
import { LevelLegend } from './sub-components/LevelLegend';
import './FlyingTilesPicker.css';

const FlyingTilesPicker = <T extends string>(props: FlyingTilesPickerProps<T>) => {
  const { label, cards, chosen, several = false, disabled = false, onPick } = props;
  const values = useMemo(() => cards.map(({ value }) => value), [cards]);
  const { gridRef, onKeyDown } = useCardArrows({ values, several, onPick });
  const entry = values.find((value) => chosen.includes(value)) ?? values[0];
  return (
    <Box ref={gridRef} role={several ? 'group' : 'radiogroup'} aria-label={label} onKeyDown={onKeyDown} className="flying-tiles-picker">
      <LevelLegend levels={levelsOf(cards)} />
      <Grid minColWidth={CARD_MIN_WIDTH} gap="sm">
        {cards.map((card) => (
          <FlyingTilesCard key={card.value} card={card} chosen={chosen.includes(card.value)} several={several} tabbable={card.value === entry} disabled={disabled} onPick={onPick} />
        ))}
      </Grid>
    </Box>
  );
};

export { FlyingTilesPicker };
