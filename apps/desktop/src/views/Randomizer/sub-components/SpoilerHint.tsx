/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { SpoilerHintProps } from './SpoilerHint.type';

const SpoilerHint = ({ text }: SpoilerHintProps) => (
  <Box className="randomizer-page__scroll">
    <Box className="randomizer-page__panel">
      <Text className="randomizer-page__hint">{text}</Text>
    </Box>
  </Box>
);

export { SpoilerHint };
