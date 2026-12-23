/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { COLUMN_HEADS } from '../HexGrid.constants';

/** The fixed line above the grid: one head per column, 00 to 0F, after the room of the row labels. */
const HexColumnHeads = () => (
  <Box className="hex-grid__heads" aria-hidden="true">
    <Box className="hex-grid__head" />
    {COLUMN_HEADS.map((head) => <Box key={head} className="hex-grid__head">{head}</Box>)}
  </Box>
);

export { HexColumnHeads };
