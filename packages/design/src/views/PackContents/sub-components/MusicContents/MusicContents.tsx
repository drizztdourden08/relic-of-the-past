/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { TrackList } from '../../../../packs/music/compounds/TrackList';
import { readMusicPack } from '../../behavior/read-music-pack';
import { usePackRead } from '../../behavior/usePackRead';
import { usePackAudition } from '../../behavior/usePackAudition';
import { ContentsStatus } from '../ContentsStatus';
import type { PackKindProps } from '../../PackContents.type';

const MusicContents = (props: PackKindProps) => {
  const { source, words } = props;
  const { data, failure } = usePackRead(source, readMusicPack);
  const { playing, loading, audition, failures, toggle } = usePackAudition(source, data);
  const { playProblem, tracks } = words;
  const notes = useMemo(() => new Map([...failures].map(([name, cause]) => [name, playProblem(cause)])), [failures, playProblem]);

  if (!data) return <ContentsStatus failure={failure} words={words} />;
  return (
    <TrackList
      manifest={data.manifest}
      playing={playing}
      loading={loading}
      audition={audition}
      notes={notes}
      words={tracks}
      onPlay={toggle}
    />
  );
};

export { MusicContents };
