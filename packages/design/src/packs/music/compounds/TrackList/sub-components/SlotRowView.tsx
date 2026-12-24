/* @layer renderer-components @kind component */
import { Status, Box, Text } from '@drizztdourden08/tessera/primitives';
import { SlotFile } from './SlotFile';
import type { SlotRowViewProps } from '../TrackList.type';

const SlotRowView = (props: SlotRowViewProps) => {
  const { row, playing, loading, audition, notes, words, onPlay } = props;

  return (
    <Box className="pack-tracks__row">
      <Text as="span" className="pack-tracks__num">{row.number}</Text>
      <Text as="span" className="pack-tracks__title">{row.title}</Text>
      {row.layerCount > 1 ? <Status tone="success">{words.layerCount(row.layerCount)}</Status> : <Box />}
      <Box className="pack-tracks__files">
        {row.files.length === 0 ? <Text as="span" variant="caption">{words.noFile}</Text> : null}
        {row.files.map((name) => (
          <SlotFile
            key={name}
            name={name}
            playing={playing === name}
            loading={loading === name}
            audition={playing === name ? audition : null}
            note={notes.get(name)}
            words={words}
            onPlay={onPlay}
          />
        ))}
      </Box>
    </Box>
  );
};

export { SlotRowView };
