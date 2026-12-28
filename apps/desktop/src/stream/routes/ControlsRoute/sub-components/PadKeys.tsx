/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { PadKeysProps } from '../ControlsRoute.type';

const PadKeys = ({ className, keys, pressed }: PadKeysProps) => (
  <Box className={className}>
    {keys.map((key) => (
      <Box key={key} className="stream-pad__key" data-at={key} data-pressed={pressed.has(key.toLowerCase()) ? '' : undefined}>
        {key}
      </Box>
    ))}
  </Box>
);

export { PadKeys };
