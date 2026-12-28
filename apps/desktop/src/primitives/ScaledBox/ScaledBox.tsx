/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { ScaledBoxProps } from './ScaledBox.type';
import './ScaledBox.css';

const ScaledBox = ({ ref, scale, children }: ScaledBoxProps) => (
  <Box ref={ref} className="scaled-box" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>{children}</Box>
);

export { ScaledBox };
