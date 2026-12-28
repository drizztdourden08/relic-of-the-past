/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useBoxFit } from './behavior/useBoxFit';
import type { FitBoxProps } from './FitBox.type';
import './FitBox.css';

const FitBox = ({ children, limit = 1, className }: FitBoxProps) => {
  const { roomRef, drawnRef, scale } = useBoxFit(limit);
  return (
    <Box ref={roomRef} className={['fit-box', className].filter(Boolean).join(' ')}>
      <Box ref={drawnRef} className="fit-box__drawn" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </Box>
    </Box>
  );
};

export { FitBox };
