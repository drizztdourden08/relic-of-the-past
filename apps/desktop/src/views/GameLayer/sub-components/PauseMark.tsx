/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Icon } from '@drizztdourden08/tessera/primitives';
import type { PauseMarkProps } from './PauseMark.type';

const PauseMark = ({ onResume }: PauseMarkProps) => {
  const t = useT();
  return (
    <Box className="game-layer__pause-overlay" onClick={onResume}>
      <Box className="game-layer__pause-icon">
        <Box className="game-layer__pause-bar" />
        <Box className="game-layer__pause-bar" />
      </Box>
      {onResume && <Button variant="primary" icon={<Icon name="play" />}>{t('views-game-layer:controller.resume')}</Button>}
    </Box>
  );
};

export { PauseMark };
