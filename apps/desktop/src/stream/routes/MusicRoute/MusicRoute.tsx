/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { NowPlaying } from '@app/compounds/NowPlaying';
import { useStreamStore } from '../../store/useStreamStore';

const MusicRoute = () => {
  const music = useStreamStore((s) => s.slices.music);
  if (!music || music.title === null) return null;

  return (
    <Box className="stream-music">
      <NowPlaying title={music.title} pack={music.pack} />
    </Box>
  );
};

export { MusicRoute };
