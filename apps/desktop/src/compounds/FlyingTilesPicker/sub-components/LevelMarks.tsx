/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { MARK_SLOTS } from '../FlyingTilesPicker.constants';
import type { LevelMarksProps } from '../FlyingTilesPicker.type';

const LevelMarks = ({ marks }: LevelMarksProps) => (
  <Box as="span" className="flying-tiles-picker__marks" aria-hidden>
    {MARK_SLOTS.map((slot) => <Box as="span" key={slot} className="flying-tiles-picker__mark" data-on={slot <= marks} />)}
  </Box>
);

export { LevelMarks };
