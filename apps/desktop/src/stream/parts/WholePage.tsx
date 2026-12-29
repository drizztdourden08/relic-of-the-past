/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useWholeFit } from '../behavior/useWholeFit';
import type { WholePageProps } from '../stream.type';

const WholePage = ({ least, children }: WholePageProps) => {
  const { roomRef, drawnRef } = useWholeFit(least);
  return (
    <Box ref={roomRef} className="stream-whole">
      <Box ref={drawnRef} className="stream-whole__drawn">{children}</Box>
    </Box>
  );
};

export { WholePage };
