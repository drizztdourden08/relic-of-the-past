/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useCoverTouchControls } from '@app/hooks/useCoverTouchControls';
import { SceneBackdrop } from '@app/views/SceneBackdrop';
import type { GameCoverProps } from './GameCover.type';
import './GameCover.css';

const GameCover = ({ hasScene = false, children }: GameCoverProps) => {
  useCoverTouchControls();
  return (
    <Box className="game-cover">
      {hasScene && <SceneBackdrop />}
      <Box className="game-cover__veil" />
      {children}
    </Box>
  );
};

export { GameCover };
