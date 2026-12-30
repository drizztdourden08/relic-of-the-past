/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Grid } from '@drizztdourden08/tessera/primitives';
import { CardButton } from '@app/compounds/CardButton';
import { useCardArrows } from '@app/compounds/FlyingTilesPicker';
import { CARD_MIN_WIDTH } from './PictureCards.constants';
import type { PictureCardsProps } from './PictureCards.type';

const PictureCards = <T extends string>(props: PictureCardsProps<T>) => {
  const { label, cards, chosen, disabled = false, onPick } = props;
  const values = useMemo(() => cards.filter((card) => !card.disabled).map(({ value }) => value), [cards]);
  const { gridRef, onKeyDown } = useCardArrows({ values, several: false, onPick });
  return (
    <Box ref={gridRef} role="radiogroup" aria-label={label} onKeyDown={onKeyDown}>
      <Grid minColWidth={CARD_MIN_WIDTH} gap="sm">
        {cards.map((card) => (
          <CardButton
            key={card.value}
            name={card.label}
            picture={card.picture}
            role="radio"
            aria-checked={card.value === chosen}
            aria-label={card.label}
            tabIndex={card.value === chosen ? 0 : -1}
            disabled={disabled || card.disabled}
            data-card={card.disabled ? undefined : card.value}
            onClick={() => onPick(card.value)}
          />
        ))}
      </Grid>
    </Box>
  );
};

export { PictureCards };
