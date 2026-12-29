/* @layer site-kit @kind component */
import { Fragment } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { formatRunTime } from '@rotp/run-record';
import type { CheckRunFactsProps } from '../CheckRun.type';
import { raceFacts } from '../behavior/race-facts';

const CheckRunFacts = ({ words, facts, renderBuilds }: CheckRunFactsProps) => {
  const { realMs, gameMs, marks, builds } = facts;
  return (
    <Box as="dl" className="check-run__facts">
      {raceFacts(facts, words).map(({ label, value }) => (
        <Fragment key={label}>
          <Text as="dt" variant="caption" tone="faint">{label}</Text>
          <Text as="dd">{value}</Text>
        </Fragment>
      ))}
      <Text as="dt" variant="caption" tone="faint">{words.real}</Text>
      <Text as="dd" mono numeric>{formatRunTime(realMs)}</Text>
      <Text as="dt" variant="caption" tone="faint">{words.game}</Text>
      <Text as="dd" mono numeric>{formatRunTime(gameMs)}</Text>
      <Text as="dt" variant="caption" tone="faint">{words.marks}</Text>
      <Text as="dd">{marks.length === 0 ? words.noMarks : marks.map((mark) => words.markNames[mark]).join(', ')}</Text>
      {renderBuilds !== undefined && builds.length > 0 && (
        <>
          <Text as="dt" variant="caption" tone="faint">{words.build}</Text>
          <Text as="dd">{renderBuilds(builds)}</Text>
        </>
      )}
    </Box>
  );
};

export { CheckRunFacts };
