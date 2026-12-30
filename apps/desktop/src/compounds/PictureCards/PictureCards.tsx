/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Grid, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { useCardArrows } from '@app/compounds/FlyingTilesPicker';
import { CARD_MIN_WIDTH } from './PictureCards.constants';
import type { PictureCardsProps } from './PictureCards.type';
import '@app/compounds/FlyingTilesPicker/FlyingTilesPicker.css';

const PictureCards = <T extends string>(props: PictureCardsProps<T>) => {
  const { label, cards, chosen, disabled = false, onPick } = props;
  const values = useMemo(() => cards.filter((card) => !card.disabled).map(({ value }) => value), [cards]);
  const { gridRef, onKeyDown } = useCardArrows({ values, several: false, onPick });
  return (
    <Box ref={gridRef} role="radiogroup" aria-label={label} onKeyDown={onKeyDown}>
      <Grid minColWidth={CARD_MIN_WIDTH} gap="sm">
        {cards.map((card) => (
          <Pressable
            key={card.value}
            className="flying-tiles-picker__card"
            role="radio"
            aria-checked={card.value === chosen}
            aria-label={card.label}
            tabIndex={card.value === chosen ? 0 : -1}
            disabled={disabled || card.disabled}
            data-card={card.disabled ? undefined : card.value}
            onClick={() => onPick(card.value)}
          >
            {card.picture}
            <Text as="span" className="flying-tiles-picker__name">{card.label}</Text>
          </Pressable>
        ))}
      </Grid>
    </Box>
  );
};

export { PictureCards };
