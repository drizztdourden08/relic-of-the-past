/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box, EmptyState, Text } from '@drizztdourden08/tessera/primitives';
import { SlotSection } from './sub-components/SlotSection';
import { packSummary } from './behavior/pack-summary';
import { soundRows } from './behavior/sound-rows';
import { summaryText } from './behavior/summary-text';
import { trackRows } from './behavior/track-rows';
import type { TrackListProps } from './TrackList.type';
import './TrackList.css';

const TrackList = (props: TrackListProps) => {
  const { manifest, playing, loading, audition, notes, words, onPlay, className } = props;
  const tracks = useMemo(() => trackRows(manifest, words.trackName), [manifest, words]);
  const sounds = useMemo(() => soundRows(manifest, words.channels), [manifest, words]);
  const summary = useMemo(() => summaryText(packSummary(manifest), words), [manifest, words]);
  const shared = { playing, loading, audition, notes, words, onPlay };

  return (
    <Box className={`pack-tracks${className ? ` ${className}` : ''}`}>
      <Text className="pack-tracks__summary">{summary}</Text>
      {tracks.length === 0 && sounds.length === 0 ? <EmptyState message={words.empty} /> : null}
      <SlotSection title={words.music} rows={tracks} {...shared} />
      <SlotSection title={words.sounds} rows={sounds} {...shared} />
    </Box>
  );
};

export { TrackList };
