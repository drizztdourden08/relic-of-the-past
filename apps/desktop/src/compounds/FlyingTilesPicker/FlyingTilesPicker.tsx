/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Grid } from '@drizztdourden08/tessera/primitives';
import { useArrowPick } from './behavior/useArrowPick';
import { CARD_MIN_WIDTH } from './FlyingTilesPicker.constants';
import type { FlyingTilesPickerProps } from './FlyingTilesPicker.type';
import { FlyingTilesCard } from './sub-components/FlyingTilesCard';
import './FlyingTilesPicker.css';

const FlyingTilesPicker = <T extends string>(props: FlyingTilesPickerProps<T>) => {
  const { label, value, options, disabled = false, onChange } = props;
  const values = useMemo(() => options.map((option) => option.value), [options]);
  const { gridRef, onKeyDown } = useArrowPick({ values, value, onChange });
  return (
    <Box ref={gridRef} role="radiogroup" aria-label={label} onKeyDown={onKeyDown}>
      <Grid minColWidth={CARD_MIN_WIDTH} gap="xs">
        {options.map((option) => (
          <FlyingTilesCard key={option.value} option={option} selected={option.value === value} disabled={disabled} onChange={onChange} />
        ))}
      </Grid>
    </Box>
  );
};

export { FlyingTilesPicker };
