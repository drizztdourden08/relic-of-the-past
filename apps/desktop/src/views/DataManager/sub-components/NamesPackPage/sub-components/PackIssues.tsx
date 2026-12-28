/* @layer renderer-components @kind component */
import { Box, Callout, Text } from '@drizztdourden08/tessera/primitives';
import { useIssueInView } from '../behavior/useIssueInView';
import type { PackIssuesProps } from '../NamesPackPage.type';

const PackIssues = ({ issues }: PackIssuesProps) => {
  const { listRef } = useIssueInView(issues);

  return (
    <Callout tone="danger" className="pack-names__issues">
      <Box ref={listRef} className="pack-names__issue-list">
        {issues.map(({ id, text }) => <Text key={id} variant="caption">{text}</Text>)}
      </Box>
    </Callout>
  );
};

export { PackIssues };
