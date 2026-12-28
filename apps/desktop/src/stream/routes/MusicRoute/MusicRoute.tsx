/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { NowPlaying } from '@app/compounds/NowPlaying';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import { SONG_ROOM } from '../../stream.constants';

const MusicRoute = () => {
  const music = useStreamStore((s) => s.slices.music);
  if (typeof music?.title !== 'string') return null;

  return (
    <WholePage least={SONG_ROOM}>
      <Box className="stream-music">
        <NowPlaying title={music.title} pack={music.pack} />
      </Box>
    </WholePage>
  );
};

export { MusicRoute };
