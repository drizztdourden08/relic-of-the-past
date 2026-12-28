/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';

const PauseMark = () => (
  <Box className="game-layer__pause-overlay">
    <Box className="game-layer__pause-icon">
      <Box className="game-layer__pause-bar" />
      <Box className="game-layer__pause-bar" />
    </Box>
  </Box>
);

export { PauseMark };
