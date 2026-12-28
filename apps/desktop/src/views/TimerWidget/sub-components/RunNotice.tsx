/* @layer renderer-widgets @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { RunNoticeProps } from './RunNotice.type';

const RunNotice = ({ text, hint }: RunNoticeProps) => (
  <Box className="timer-widget" data-status="idle">
    <Text className="timer-widget__status">{text}</Text>
    {hint !== undefined && <Text variant="caption" tone="faint">{hint}</Text>}
  </Box>
);

export { RunNotice };
