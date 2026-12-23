/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { PreviewPromptProps } from './preview.type';

const PreviewPrompt = (props: PreviewPromptProps) => {
  const { ends, position, total, hasChoice, words } = props;
  const atEnd = position >= total;

  return (
    <Box className="preview-prompt">
      <Text as="span" variant="caption" className="preview-prompt__count">
        {words.box(position, total)}
      </Text>
      {atEnd && ends === 'message-end' ? (
        <Text as="span" variant="caption" className="preview-prompt__closed">
          {words.closes}
        </Text>
      ) : null}
      {hasChoice ? (
        <Text as="span" variant="caption" className="preview-prompt__action">
          {words.choose}
        </Text>
      ) : null}
      <Text as="span" variant="caption" className="preview-prompt__action">
        {atEnd ? words.restart : words.next}
      </Text>
    </Box>
  );
};

export { PreviewPrompt };
