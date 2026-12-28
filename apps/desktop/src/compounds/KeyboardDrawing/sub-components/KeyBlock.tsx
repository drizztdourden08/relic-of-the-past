/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { BLOCK_CODES } from '@app/input/key-places';
import type { KeyBlockProps } from '../KeyboardDrawing.type';
import { KeyGrid } from './KeyGrid';

const KeyBlock = ({ size, pressed }: KeyBlockProps) => (
  <Box className="key-block" aria-hidden="true">
    <KeyGrid codes={BLOCK_CODES[size]} pressed={pressed} />
  </Box>
);

export { KeyBlock };
