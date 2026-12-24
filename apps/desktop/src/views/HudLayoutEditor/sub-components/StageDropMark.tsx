/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { StageDropMarkProps } from './StageDropMark.type';

const StageDropMark = (props: StageDropMarkProps) => {
  const { drop, scale } = props;
  if (!drop) return null;
  const { mark, tone } = drop;
  const style = {
    left: mark.x * scale,
    top: mark.y * scale,
    width: mark.w * scale,
    height: mark.h * scale,
  };

  return (
    <Box className="hud-stage__mark" data-tone={tone} style={style}>
      {drop.kind === 'offset' && (
        <Text className="hud-stage__measured">{drop.offset.x}, {drop.offset.y}</Text>
      )}
    </Box>
  );
};

export { StageDropMark };
