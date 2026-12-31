/* @layer renderer-widgets @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { UnusedDoorsLineProps } from './UnusedDoorsLine.type';
import './GoalLine.css';

const UnusedDoorsLine = ({ count }: UnusedDoorsLineProps) => {
  const t = useT();
  if (count === 0) return null;

  return (
    <Box className="goal-line">
      <Text className="goal-line__title">{t('views-checks:doors.unused', { count })}</Text>
    </Box>
  );
};

export { UnusedDoorsLine };
