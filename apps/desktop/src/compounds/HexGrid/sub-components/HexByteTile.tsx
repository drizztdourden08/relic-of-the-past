/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { HexByteTileProps } from '../HexGrid.type';

/** One byte of the grid. It is the grid cell itself: a click picks it and a hex digit types over it. */
const HexByteTile = ({ cell, offset, text, picked, fixed, onSelect, onType }: HexByteTileProps) => (
  <Box
    {...cell}
    aria-selected={picked}
    aria-readonly={fixed}
    onClick={() => onSelect(offset)}
    onKeyDown={(event) => {
      if (!onType(offset, event)) cell.onKeyDown(event);
    }}
  >
    {text}
  </Box>
);

export { HexByteTile };
