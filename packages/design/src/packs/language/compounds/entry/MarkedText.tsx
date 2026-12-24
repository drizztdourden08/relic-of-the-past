/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { splitByMatch } from './split-by-match';
import type { MarkedTextProps } from './MarkedText.type';

const MarkedText = (props: MarkedTextProps) => {
  const { text, mark = '' } = props;

  return splitByMatch(text, mark).map((part, at) => (
    at % 2 === 0 ? part : <Text key={at} as="mark" className="entry-mark">{part}</Text>
  ));
};

export { MarkedText };
