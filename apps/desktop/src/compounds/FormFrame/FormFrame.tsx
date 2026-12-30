/* @layer renderer-components @kind component */
import { useLayoutEffect, useRef } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import type { FormFrameProps } from './FormFrame.type';
import './FormFrame.css';

const FormFrame = ({ stepId, children }: FormFrameProps) => {
  const frameRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    frameRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [stepId]);

  return (
    <Box ref={frameRef} className="form-frame">
      <Box className="form-frame__flow">{children}</Box>
    </Box>
  );
};

export { FormFrame };
