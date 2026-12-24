/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { rulerTicks } from '@app/hud-layout-editing/stage-view';
import type { StageRulerProps } from './StageRuler.type';

const StageRuler = (props: StageRulerProps) => {
  const { axis, length, scale, origin, mark } = props;
  const ticks = useMemo(() => rulerTicks(length, scale), [length, scale]);
  const along = axis === 'x' ? 'left' : 'top';
  const span = axis === 'x' ? 'width' : 'height';

  return (
    <Box className="hud-ruler" data-axis={axis} aria-hidden="true">
      {mark && (
        <Box className="hud-ruler__mark" style={{ [along]: origin + mark.from * scale, [span]: Math.max(1, mark.size * scale) }} />
      )}
      {ticks.map((tick) => (
        <Box key={tick.at} className="hud-ruler__tick" data-major={tick.isMajor || undefined} style={{ [along]: origin + tick.at * scale }}>
          {tick.isMajor && <Text className="hud-ruler__label">{tick.at}</Text>}
        </Box>
      ))}
    </Box>
  );
};

export { StageRuler };
