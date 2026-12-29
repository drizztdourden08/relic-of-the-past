/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { LevelMarks } from './LevelMarks';
import type { LevelLegendProps } from '../FlyingTilesPicker.type';

const LevelLegend = ({ levels }: LevelLegendProps) => (
  <Box className="flying-tiles-picker__legend" aria-hidden>
    {levels.map(({ level, marks }) => (
      <Box as="span" key={level} className="flying-tiles-picker__legend-item">
        <LevelMarks marks={marks} />
        <Text as="span" variant="caption" tone="dim">{level}</Text>
      </Box>
    ))}
  </Box>
);

export { LevelLegend };
