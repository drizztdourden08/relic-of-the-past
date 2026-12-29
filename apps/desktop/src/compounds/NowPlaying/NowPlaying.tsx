/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { NowPlayingProps } from './NowPlaying.type';
import './NowPlaying.css';

const NowPlaying = ({ title, pack }: NowPlayingProps) => (
  <Box className="now-playing">
    <Box className="now-playing__mark" aria-hidden="true">
      <Box className="now-playing__bar" />
      <Box className="now-playing__bar" />
      <Box className="now-playing__bar" />
    </Box>
    <Box className="now-playing__text">
      <Text className="now-playing__title">{title}</Text>
      {pack ? <Text className="now-playing__pack">{pack}</Text> : null}
    </Box>
  </Box>
);

export { NowPlaying };
