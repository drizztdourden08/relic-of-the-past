/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { hostRectOf, sideGaps } from '@app/hud-layout-editing/stage-view';
import type { StageDistancesProps } from './StageDistances.type';

const StageDistances = (props: StageDistancesProps) => {
  const { placed, selectedId, view, scale } = props;
  const own = placed.find((entry) => entry.id === selectedId);
  if (!own || selectedId === null) return null;
  const gaps = sideGaps({ rect: own.rect, host: hostRectOf(placed, selectedId, view) });

  return (
    <Box className="hud-distances" aria-hidden="true">
      {gaps.map((gap) => (
        <Box
          key={gap.side}
          className="hud-distances__line"
          data-side={gap.side}
          style={{ left: gap.line.x * scale, top: gap.line.y * scale, width: gap.line.w * scale, height: gap.line.h * scale }}
        >
          <Text className="hud-distances__label">{Math.round(gap.size)}</Text>
        </Box>
      ))}
    </Box>
  );
};

export { StageDistances };
