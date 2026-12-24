/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { MarkedText } from './MarkedText';
import type { ReadViewProps } from './entry.type';
import './ReadView.css';

const ReadView = (props: ReadViewProps) => {
  const { prose, note, emptyWords, highlight } = props;

  return (
    <Box className="read-view">
      {prose.trim().length > 0 ? (
        <Text as="p" className="read-view__prose"><MarkedText text={prose} mark={highlight} /></Text>
      ) : (
        <Text as="p" variant="caption" className="read-view__empty">{emptyWords}</Text>
      )}
      {note ? (
        <Text as="p" variant="caption" className="read-view__note"><MarkedText text={note} mark={highlight} /></Text>
      ) : null}
    </Box>
  );
};

export { ReadView };
