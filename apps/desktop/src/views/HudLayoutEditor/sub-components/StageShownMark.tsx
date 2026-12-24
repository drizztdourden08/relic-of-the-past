/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { useStyleVars } from '../behavior/useStyleVars';
import type { StageShownMarkProps } from './StageShownMarks.type';

const StageShownMark = (props: StageShownMarkProps) => {
  const { rect, scale, label } = props;
  const ref = useStyleVars({
    '--hud-stage-shown-top': `${rect.y * scale}px`,
    '--hud-stage-shown-left': `${rect.x * scale}px`,
    '--hud-stage-shown-width': `${rect.w * scale}px`,
    '--hud-stage-shown-height': `${rect.h * scale}px`,
  });

  return (
    <Box ref={ref} className="hud-stage-shown">
      {label !== undefined && <Text className="hud-stage-shown__label">{label}</Text>}
    </Box>
  );
};

export { StageShownMark };
