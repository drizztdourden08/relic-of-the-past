/* @layer renderer-components @kind component */
import type { PropsWithChildren } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import './FormFrame.css';

const FormFrame = ({ children }: PropsWithChildren) => (
  <Box className="form-frame">
    <Box className="form-frame__flow">{children}</Box>
  </Box>
);

export { FormFrame };
