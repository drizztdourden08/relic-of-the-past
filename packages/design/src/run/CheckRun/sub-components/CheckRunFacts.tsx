/* @layer site-kit @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import type { CheckRunFactsProps } from '../CheckRun.type';

const CheckRunFacts = ({ words, facts }: CheckRunFactsProps) => {
  const { realMs, gameMs, marks } = facts;
  return (
    <Box as="dl" className="check-run__facts">
      <Text as="dt" variant="caption" tone="faint">{words.real}</Text>
      <Text as="dd" mono numeric>{formatRunTime(realMs)}</Text>
      <Text as="dt" variant="caption" tone="faint">{words.game}</Text>
      <Text as="dd" mono numeric>{formatRunTime(gameMs)}</Text>
      <Text as="dt" variant="caption" tone="faint">{words.marks}</Text>
      <Text as="dd">{marks.length === 0 ? words.noMarks : marks.map((mark) => words.markNames[mark]).join(', ')}</Text>
    </Box>
  );
};

export { CheckRunFacts };
