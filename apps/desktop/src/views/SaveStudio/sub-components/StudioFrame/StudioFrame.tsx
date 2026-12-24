/* @layer renderer-components @kind component */
import { Box, Callout } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioFrameProps } from './StudioFrame.type';

const StudioFrame = ({ children }: StudioFrameProps) => {
  const t = useT();

  return (
    <Box className="save-studio">
      <Box className="save-studio__banner">
        <Callout tone="warning">{t('save-studio:studio.experimental')}</Callout>
      </Box>
      {children}
    </Box>
  );
};

export { StudioFrame };
