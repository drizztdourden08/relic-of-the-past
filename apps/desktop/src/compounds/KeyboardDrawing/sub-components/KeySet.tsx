/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { KeySetProps } from '../KeyboardDrawing.type';
import { KeyGrid } from './KeyGrid';
import { OtherKeys } from './OtherKeys';

const KeySet = ({ used, pressed }: KeySetProps) => (
  <Box className="key-set">
    <KeyGrid codes={used} pressed={pressed} />
    <OtherKeys codes={pressed.filter((code) => !used.includes(code))} />
  </Box>
);

export { KeySet };
