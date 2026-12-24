/* @layer renderer-components @kind component */
import { Box, Callout, Text } from '@drizztdourden08/tessera/primitives';
import type { PackIssuesProps } from '../NamesPackPage.type';

const PackIssues = ({ issues }: PackIssuesProps) => (
  <Callout tone="danger" className="pack-names__issues">
    <Box className="pack-names__issue-list">
      {issues.map(({ id, text }) => <Text key={id} variant="caption">{text}</Text>)}
    </Box>
  </Callout>
);

export { PackIssues };
